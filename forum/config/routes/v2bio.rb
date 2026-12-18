# typed: false
# v2bio 独立扩展路由（上游 config/routes.rb 仅保留一行 draw :v2bio，长期升级零冲突）

scope format: "html" do
  get "/article-comments/:id" => "stories#article_discussion", constraints: { id: /[a-z0-9]{6}/ }
  get "/gate" => "safety_gate#show"
end
post "/gate/verify" => "safety_gate#verify"
post "/login/invite" => "login#redeem_invitation", as: :login_invite
