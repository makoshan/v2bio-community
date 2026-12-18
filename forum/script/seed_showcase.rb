# 作品沿用普通帖子；现有社区单独运行本文件就能启用展示标签。
ActiveRecord::Base.transaction do
  show_tag = Tag.find_or_create_by!(tag: "show") do |tag|
    tag.category = Category.find_or_create_by!(category: "Interaction")
    tag.description = "开发者作品 / Developer projects and demos"
    tag.privileged = false
  end
  # 只标记已导入的作者原帖，保留短链接、时间与讨论串。
  key = "imp:#{Digest::SHA256.hexdigest("openemg-from-pinch")[0, 24]}"
  project = Story.find_by(id: Keystore.value_for(key), is_deleted: false)
  Tagging.find_or_create_by!(tag: show_tag, story: project) if project
end
