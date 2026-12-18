# 先验证四个解析后的数据库路径，避免测试向主站或共享测试库写入数据。
directory = Pathname(ENV.fetch("QA_DB_DIR")).realpath
configs = ActiveRecord::Base.configurations.configs_for(env_name: Rails.env)
abort "测试库没有完全隔离" unless Rails.env.test? && configs.size == 4 &&
  configs.all? { |config| Pathname(config.database).dirname.realpath == directory }

title = "社区写入验收：双账户发帖和投票"
case ARGV.fetch(0)
when "write"
  Rails.application.load_tasks
  Rake::Task["db:schema:load"].invoke
  # 同一空库连续初始化两次，不得产生虚构的成员、约稿、帖子或互动。
  2.times { load Rails.root.join("script/seed_v2bio.rb") }
  raise "冷启动出现额外账号" unless User.order(:username).pluck(:username) == %w[mako system]
  raise "冷启动写入了社区活动" unless [Story, Comment, Vote, Invitation].all? { |model| !model.exists? }
  writer = FactoryBot.create(:user)
  reader = FactoryBot.create(:user, invited_by_user: writer)
  invitation = Invitation.create!(user: writer, new_user: reader, email: reader.email,
                                  memo: "请分享一份可以核对的实验记录。", used_at: Time.current)
  tag = Tag.find_by!(tag: "show")
  sign_in = lambda do |user|
    session = ActionDispatch::Integration::Session.new(Rails.application)
    session.host! "localhost"
    session.post "/login", params: {email: user.email, password: user.password}
    raise "测试用户登录失败" unless session.response.redirect? && session.request.session[:u].present?
    session
  end
  author_session = sign_in.call(writer)
  author_session.get "/~#{reader.username}"
  raise "受邀作者页未显示真实约稿" unless Nokogiri::HTML(author_session.response.body).at_css(".v2bio-prompt-banner")&.text&.include?(invitation.memo)
  author_session.get "/~#{writer.username}"
  raise "无邀请记录也显示了约稿" if Nokogiri::HTML(author_session.response.body).at_css(".v2bio-prompt-banner")
  author_session.get "/stories/new", params: {topic: "show"}
  form = Nokogiri::HTML(author_session.response.body)
  raise "展示作品表单未选中 show 标签" unless form.at_css('select[name="story[tags][]"] option[value="show"][selected]')
  author_session.post "/stories", params: {story: {
    title: title, description: "通过论坛正常入口创建这篇手记，用另一位读者检查投票与持久化。", tags: [tag.tag]
  }}
  story = Story.find_by!(user: writer, title: title)
  raise "发帖没有跳转到原帖" unless author_session.response.redirect? && author_session.response.location.include?(story.short_id)
  voter_session = sign_in.call(reader)
  voter_session.post "/stories/#{story.short_id}/upvote"
  raise "投票接口失败 #{voter_session.response.status}" unless voter_session.response.successful?
  2.times { load Rails.root.join("script/seed_article_discussions.rb") }
  article = Story.find_by!(short_id: "manual")
  raise "文末登录没有返回原文章" unless begin
    guest = ActionDispatch::Integration::Session.new(Rails.application)
    guest.host! "localhost"
    guest.get "/login", params: {discussion: "manual", from: "article"}
    guest.post "/login", params: {email: reader.email, password: reader.password}
    guest.response.location&.end_with?("/sequences/wrist-semg-manual/#discussion")
  end
  submit_reply = lambda do |session, page, text, parent|
    session.get page
    form = Nokogiri::HTML(session.response.body).at_css("#discussion form[action='/comments']")
    target = form&.at_css('input[name="story_id"]')&.attr("value")
    raise "评论页未关联预期原帖" unless target == article.short_id
    session.post "/comments", params: {story_id: target, comment: text, parent_comment_short_id: parent}, xhr: true
    posted = Nokogiri::HTML.fragment(session.response.body).at_css("li[data-replies]")
    raise "提交后没有返回正确的讨论数" unless posted && posted["data-replies"].to_i == article.comments.count
    article.comments.find_by!(comment: text)
  end
  first = submit_reply.call(author_session, "/article-comments/manual", "手册第二章的讨论从这里开始。", nil)
  reply = submit_reply.call(voter_session, Routes.title_path(article), "从论坛回复同一条评论。", first.short_id)
  raise "未保留嵌套关系" unless reply.parent_comment_id == first.id
  ["/article-comments/manual", Routes.title_path(article)].each do |page|
    voter_session.get page
    body = Nokogiri::HTML(voter_session.response.body).at_css("#discussion").text
    raise "两端的评论串不一致" unless [first.comment, reply.comment].all? { |text| body.include?(text) }
  end
  (directory / "expected.json").write(JSON.generate([story.short_id, writer.id, reader.id]))
when "read"
  short_id, writer_id, reader_id = JSON.parse((directory / "expected.json").read)
  story = Story.find_by!(short_id: short_id, title: title, user_id: writer_id)
  raise "重启后作品未出现在展示标签下" unless story.tags.exists?(tag: "show")
  raise "重启后没有读到第二位读者的投票" unless Vote.exists?(story_id: story.id, user_id: reader_id, vote: 1)
  raise "重启后缺少文章回复" unless Story.find_by!(short_id: "manual").comments.count == 2
  puts "通过：文章与论坛双向回复、嵌套关系、登录返回、隔离 SQLite 中发帖、另一账户投票、新 Rails 进程回读"
else
  abort "未知验证步骤"
end
