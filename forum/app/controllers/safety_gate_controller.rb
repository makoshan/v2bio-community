# typed: false

class SafetyGateController < ApplicationController
  skip_forgery_protection only: [:verify]

  PASS_OPTION = "isolated_only"

  def show
    @title = v2bio_t("gate.page_title")
  end

  def verify
    parsed = begin
      JSON.parse(request.raw_post)
    rescue
      {}
    end
    choice = (params[:option_id].presence || parsed["option_id"]).to_s

    if choice == PASS_OPTION
      token_file = Rails.root.join("..", "data", "run", "gate_passphrase.txt")
      secret_note = if ENV["V2BIO_GATE_PASSPHRASE"].present?
        ENV["V2BIO_GATE_PASSPHRASE"]
      elsif File.exist?(token_file)
        File.read(token_file).strip
      else
        "[安全核验已通过 · 实际群口令由服务端私有文件 data/run/gate_passphrase.txt 注入]"
      end

      render json: {
        passed: true,
        gate_verified: "RLD_ISOLATION_OK",
        join_instructions: secret_note
      }, status: :ok
    else
      render json: {
        passed: false,
        reason_zh: v2bio_t("gate.fail_reason", lang: "zh"),
        reason_en: v2bio_t("gate.fail_reason", lang: "en")
      }, status: :bad_request
    end
  end
end
