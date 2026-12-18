# typed: false
# v2bio 零侵入覆盖层：不改上游 app/controllers、app/models、app/views 与 config/application.rb
# 所有定制模板放在 app/views_v2bio/，确保未来从 lobsters-upstream 同步时几乎零冲突。

# 旧源站冻结后，即使误启本目录的后台任务也不能再写论坛库。
unless Rails.env.test?
  old_origin_state = Rails.root.join("../data/run/origin-state")
  if old_origin_state.exist? && old_origin_state.read.strip != "active"
    raise "v2bio 源站已冻结，请从新源站管理论坛"
  end
end

module V2bioAppMeta
  def name
    "v2bio"
  end

  def domain
    ENV.fetch("V2BIO_DOMAIN", "127.0.0.1:3420")
  end

  def og_description
    "Bioelectric × Human Interface bilingual engineering community, lab notebooks, and sequences."
  end

  def ssl?
    ENV["V2BIO_SSL"] == "true"
  end

  def allow_invitation_requests?
    true
  end
end

Rails.application.singleton_class.prepend(V2bioAppMeta) unless Rails.application.singleton_class.ancestors.include?(V2bioAppMeta)

# Lobsters 默认冻结 DEFAULT_PARSERS = {}；允许宿主网关本机回环请求且保留 CSP 严格模式，同时放行同源字体资产
# 直接扩展上游策略；Rails 的块写法会替换整套策略。
Rails.application.config.content_security_policy.font_src :self

Rails.application.config.hosts.clear if Rails.env.development?
if ENV["V2BIO_DOMAIN"].present?
  v2_host = ENV["V2BIO_DOMAIN"].strip
  v2_proto = (ENV["V2BIO_SSL"] == "true") ? "https" : "http"
  Rails.application.config.action_mailer.default_url_options = { host: v2_host, protocol: v2_proto }
  Rails.application.routes.default_url_options[:host] = v2_host
  Rails.application.routes.default_url_options[:protocol] = v2_proto
  unless Rails.env.development?
    Rails.application.config.hosts << v2_host
    Rails.application.config.hosts << "www.#{v2_host}"
    Rails.application.config.hosts << "127.0.0.1"
    Rails.application.config.hosts << "localhost"
  end
end

if Rails.env.production?
  # 公网反代传递 HTTPS，回环仍用 HTTP。由 SSL 中间件为公网请求设置安全 Cookie。
  config = Rails.application.config
  config.assume_ssl = false
  config.ssl_options[:redirect] = {exclude: ->(request) { %w[localhost 127.0.0.1].include?(request.host) }}
  config.session_options[:secure] = false
  config.comment_redirect_cache_dir = Rails.root.join("tmp", "comment_redirects", "c").to_s
  config.action_controller.page_cache_directory = Rails.root.join("tmp", "page_cache").to_s
end

module V2bioControllerOverlay
  LANG_COOKIE = "v2_lang"

  def self.prepended(base)
    base.prepend_view_path Rails.root.join("app", "views_v2bio")
    base.include V2bioI18nHelper
    base.helper V2bioI18nHelper
    base.prepend_before_action :v2bio_resolve_language
    base.before_action :v2bio_prepare_rail_data
  end

  def v2bio_resolve_language
    if params[:lang].in?(%w[zh en])
      cookies[LANG_COOKIE] = { value: params[:lang], expires: 1.year.from_now, httponly: false, same_site: :lax }
      @v2_lang = params[:lang]
    else
      @v2_lang = (cookies[LANG_COOKIE] == "en") ? "en" : "zh"
    end
  end

  def v2bio_prepare_rail_data
    @v2bio_feed_layout = (
      controller_name == "home" &&
      action_name.in?(%w[index active newest recent single_tag multi_tag category for_domain for_origin top])
    )
    if @v2bio_feed_layout
      @v2bio_recent_comments = Comment.where(is_deleted: false, is_moderated: false)
                                      .includes(:user, :story)
                                      .order(created_at: :desc)
                                      .limit(5)
    end
    @v2bio_show_lead = (
      controller_name == "home" &&
      action_name == "index" &&
      params[:order].blank? &&
      (@page.nil? || @page <= 1)
    )
    if @v2bio_show_lead
      @v2bio_projects = Story.tagged(@user, Tag.active.where(tag: "show"))
                             .where(is_deleted: false, is_moderated: false)
                             .not_hidden_by(@user).filter_tags(filtered_tags.map(&:id)).limit(3)
      @v2bio_lead_story = Story.find_by(short_id: "flex01", is_deleted: false)
    end
  end

  def remove_unknown_cookies
    saved_lang = cookies[LANG_COOKIE]
    super
    if saved_lang.in?(%w[zh en])
      cookies[LANG_COOKIE] = { value: saved_lang, expires: 1.year.from_now, httponly: false, same_site: :lax }
    end
  end

  def clear_session_cookie?
    return false if cookies[LANG_COOKIE].present? || params[:lang].present? || params[:order].present?
    super
  end
end

module V2bioHomeOverlay
  def index
    return redirect_to("/t/show") if request.format.html? && params[:sort] == "show"
    if params[:order] == "unanswered" && request.format.html?
      @stories = Story.where(is_deleted: false, is_moderated: false, merged_story_id: nil, comments_count: 0)
                      .not_hidden_by(@user).filter_tags(filtered_tags.map(&:id))
                      .includes(:user, :tags, :domain, :origin)
                      .order(created_at: :desc)
                      .limit(25)
      @show_more = false
      @title = v2bio_t("modes.unanswered")
      @root_path = false
      render action: "index"
      return
    end
    super
    if request.format.html? && (@page.nil? || @page <= 1) && params[:order].blank?
      # 按 DESIGN.md D1.1：主讨论流默认按最近发帖或回复活动时间排序
      @stories = Story.where(is_deleted: false, is_moderated: false, merged_story_id: nil)
                      .not_hidden_by(@user).filter_tags(filtered_tags.map(&:id))
                      .includes(:user, :tags, :domain, :origin)
                      .order(Arel.sql("COALESCE(last_comment_at, created_at) DESC"))
                      .limit(25)
    end
  end
end

module V2bioUsersOverlay
  def show
    @invitation_prompt = Invitation.where(new_user_id: @showing_user.id).order(id: :desc).first
    @notebook_stories = Story.where(user_id: @showing_user.id, is_deleted: false)
                             .includes(:tags)
                             .order(created_at: :desc)
                             .limit(20)
    @recent_user_comments = Comment.where(user_id: @showing_user.id, is_deleted: false, is_moderated: false)
                                   .includes(:story)
                                   .order(created_at: :desc)
                                   .limit(10)
    super
  end
end

# 开发模式的性能浮层会遮住嵌入评论中的登录入口。
if defined?(Rack::MiniProfiler)
  Rack::MiniProfiler.config.skip_paths |= ["/article-comments/"]
end

module V2bioStoriesOverlay
  def self.prepended(base)
    base.around_action :track_article_reads, only: :article_discussion, if: -> { @user.present? }
  end

  private def track_article_reads(&action)
    track_story_reads(&action)
  end

  # 沿用原帖的权限、合并帖与评论树；嵌入地址独立于原帖的页面缓存。
  def article_discussion
    @story ||= Story.find_by!(short_id: params[:id])
    if @story.merged_into_story && @story.can_be_seen_by_user?(@user)
      return redirect_to action: :article_discussion, id: @story.merged_into_story.short_id
    end
    @v2bio_embedded = true
    expires_now
    params[:title] = @story.title_as_slug
    show
  end

  def new
    super
    return if performed? || params[:topic] != "show"
    tag = Tag.active.find_by(tag: "show")
    @story.tags = [tag] if tag&.can_be_applied_by?(@user)
  end
end

module V2bioDiscussionLogin
  def index
    if params[:discussion].present? && (story = Story.find_by(short_id: params[:discussion])) && story.can_be_seen_by_user?(@user)
      # 返回路径只取自本站的文章绑定或 Rails 路由。
      binding_key = Keystore.where(value: story.id).where("key LIKE 'article:/%'").pick(:key) if params[:from] == "article"
      path = binding_key&.delete_prefix("article:") || Routes.title_path(story)
      session[:redirect_to] = "#{path}#discussion"
    end
    super
  end

  # 允许用户在登录页直接输入邀请码或粘贴完整邀请链接，校验字符集后跳转到原生 /invitations/:code 注册激活页
  def redeem_invitation
    return redirect_to("/") if @user.present?

    raw = params[:invitation_code].to_s.strip
    code = raw.sub(%r{\Ahttps?://[^/]+/invitations/}i, "")
              .sub(%r{\A/invitations/}i, "")
              .split(/[?#]/, 2)
              .first
              .to_s
              .strip

    unless code.match?(/\A[A-Za-z0-9_-]{4,64}\z/)
      flash[:error] = v2bio_t("login_page.invite_redeem_invalid")
      return redirect_to(login_path)
    end

    redirect_to "/invitations/#{code}"
  end
end

Rails.application.config.to_prepare do
  LoginController.prepend(V2bioDiscussionLogin) unless LoginController.ancestors.include?(V2bioDiscussionLogin)
  StoriesController.prepend(V2bioStoriesOverlay) unless StoriesController.ancestors.include?(V2bioStoriesOverlay)
  ApplicationController.prepend(V2bioControllerOverlay) unless ApplicationController.ancestors.include?(V2bioControllerOverlay)
  HomeController.prepend(V2bioHomeOverlay) unless HomeController.ancestors.include?(V2bioHomeOverlay)
  UsersController.prepend(V2bioUsersOverlay) unless UsersController.ancestors.include?(V2bioUsersOverlay)
end
