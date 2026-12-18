# typed: false

module V2bioI18nHelper
  UI_DICT_PATH = Rails.root.join("config", "v2bio_ui.yml")

  def self.dictionary
    if Rails.env.development?
      YAML.safe_load_file(UI_DICT_PATH)
    else
      @dictionary ||= YAML.safe_load_file(UI_DICT_PATH).freeze
    end
  end

  def v2bio_en?
    @v2_lang == "en"
  end

  def v2bio_t(key, lang: nil)
    locale = (lang || (v2bio_en? ? "en" : "zh")).to_s
    entry = V2bioI18nHelper.dictionary.dig(*key.to_s.split("."))
    raise KeyError, "Missing v2bio_ui key: #{key} (#{locale})" unless entry.is_a?(Hash) && entry.key?(locale)
    entry.fetch(locale)
  end

  def v2bio_replies_label(count, lead: false)
    n = count.to_i
    unit_key = if lead
      (n == 1) ? "lead.replies_one" : "lead.replies_unit"
    else
      (n == 1) ? "forum.replies_one" : "forum.replies_unit"
    end
    "#{n} #{v2bio_t(unit_key)}"
  end
end
