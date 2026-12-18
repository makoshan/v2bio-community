# 由文章元数据绑定论坛主题。安装时只为明确开放评论的文章建帖。
require "yaml"
wiki = Rails.root.join("../wiki")
author = User.find_by!(username: "system")
tag = Tag.find_by!(tag: "meta")
Story.transaction do
  Dir[wiki.join("{weekly,sequences,biohci}/*.md")].sort.each do |file|
    header = File.read(file).match(/\A---\n(.*?)\n(?:\.\.\.|---)\s*$/m)
    next unless header
    metadata = YAML.safe_load(header[1], permitted_classes: [Date, Time])
    id = metadata.fetch("discussion-id", nil)
    next unless id
    raise "无效讨论短码 #{id}" unless id.match?(/\A[a-z0-9]{6}\z/)
    path = "/" + Pathname(file).relative_path_from(wiki).sub_ext("").to_s + "/"
    description = "[阅读文章 · Read the article](#{path})"
    if (existing = Story.find_by(short_id: id))
      # 帖子可编辑或被版主关闭。映射依靠独立标记，避免冲突时覆盖旧帖。
      raise "讨论短码已被另一篇文章占用 #{id}" unless Keystore.value_for("article:#{path}") == existing.id
      next
    end
    story = Story.create!(title: metadata.fetch("title"), description: description, user: author,
                          user_is_author: false, tags: [tag], created_at: metadata.fetch("created").to_time)
    story.update_column(:short_id, id)
    Keystore.put("article:#{path}", story.id)
  end
end
