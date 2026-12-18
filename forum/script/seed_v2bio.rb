# typed: false
require "securerandom"
ENV["LAUNCHY_DRY_RUN"] = "true"
ENV["BROWSER"] = File::NULL

ActiveRecord::Base.transaction do
  # 确保上游 Lobsters 2026-11 所需的系统账号存在
  unless User.exists?(username: "system")
    sys_pw = SecureRandom.hex(24)
    sys = User.new(
      username: "system",
      email: "system@v2bio.org",
      password: sys_pw,
      password_confirmation: sys_pw,
      is_admin: true,
      is_moderator: true,
      karma: 0,
      about: "System automated account"
    )
    sys.state = "active" if sys.respond_to?(:state=)
    sys.save!
  end

  cat_hw = Category.find_or_create_by!(category: "Hardware")
  cat_ml = Category.find_or_create_by!(category: "Decoding")
  cat_hci = Category.find_or_create_by!(category: "Interaction")
  cat_ed = Category.find_or_create_by!(category: "Editorial")

  tags_spec = [
    { tag: "curated", category: cat_ed, description: "精选 / Curated evergreen posts selected by editors", privileged: true, hotness_mod: 2.0 },
    { tag: "notebook", category: cat_ed, description: "个人实验手记 / Personal Lab Notebook (including failed runs)", privileged: false, hotness_mod: 0.5 },
    { tag: "cross-donning", category: cat_ml, description: "跨佩戴泛化 / Re-donning drift & session-split Wiki-Tag", privileged: false, hotness_mod: 1.0 },
    { tag: "semg", category: cat_hw, description: "腕部表面肌电 / Wrist sEMG hardware & wearability", privileged: false, hotness_mod: 0.5 },
    { tag: "pcb", category: cat_hw, description: "低噪前端与干电极 / Low-noise AFE PCB, RLD & dry electrodes", privileged: false, hotness_mod: 0.5 },
    { tag: "model", category: cat_ml, description: "测试划分与基模 / Honest splits & neuromotor foundation models", privileged: false, hotness_mod: 0.5 },
    { tag: "hci", category: cat_hci, description: "OS 驱动与多模态交互 / IMU + discrete sEMG cursor daemons", privileged: false, hotness_mod: 0.5 },
    { tag: "eog", category: cat_hci, description: "眼电与眼动交互 / Electrooculography & gaze interfaces", privileged: false, hotness_mod: 0.5 },
    { tag: "eeg", category: cat_hci, description: "脑电接口 / Non-invasive EEG & evoked potential interfaces", privileged: false, hotness_mod: 0.5 },
    { tag: "meta", category: cat_ed, description: "社区共建与成书评议 / Community review & sequence compilation", privileged: false, hotness_mod: 0.0 }
  ]

  tags_spec.each do |spec|
    t = Tag.find_or_initialize_by(tag: spec[:tag])
    t.category = spec[:category]
    t.description = spec[:description][0, 98]
    t.privileged = spec[:privileged]
    t.hotness_mod = spec[:hotness_mod]
    t.permit_by_new_users = true
    t.save!
  end

  # 冷启动只准备站务与真实文稿的署名账户。已有资料、声望与邀请关系由论坛维护。
  User.find_or_create_by!(username: "mako") do |user|
    user.email = "mako@v2bio.org"
    user.password = user.password_confirmation = SecureRandom.hex(20)
    user.is_admin = user.is_moderator = true
    user.about = "v2bio 发起人"
    user.homepage = "https://v2bio.org/wiki/"
    user.settings["github_username"] = "makoshan"
    user.state = "active" if user.respond_to?(:state=)
  end
end

load Rails.root.join("script/seed_showcase.rb")

puts "v2bio seed complete: Users=#{User.count}, Stories=#{Story.count}, Comments=#{Comment.count}, Tags=#{Tag.count}"
