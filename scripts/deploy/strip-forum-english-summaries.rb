# typed: false
# frozen_string_literal: true
# v2bio 论坛公开帖英文摘要块清理脚本（经由 rails runner 执行）
# 作用：精准剥离中文帖子正文里的 **English summary:** / # English Summary / *English reading note.* 块，
#       同步调用 Lobsters 原生 Markdown 渲染更新 markeddown_description，并刷新 story_texts（FTS5 全文索引）。
#
# 用法：
#   bundle exec rails runner ../scripts/deploy/strip-forum-english-summaries.rb --dry-run
#   bundle exec rails runner ../scripts/deploy/strip-forum-english-summaries.rb --apply --backup-verified=/abs/path/to/backup.sqlite3
#   ruby scripts/deploy/strip-forum-english-summaries.rb --selftest

require "fileutils"
require "json"

module V2bioEnglishSummaryStripper
  BANNED_PATTERNS = [
    /(\*\*English\s+summary[.:：]?\*\*|\*\*English\s+summary\*\*\s*[.:：]|(?:^|\n)\s*English\s+summary[.:：])/im,
    /^\#{1,6}\s+English\s+(?:Summary|Takeaway)\b/im,
    /(?:\{\#|\bid=["'])(?:en-summary|english-takeaway)\b/i,
    /\*English\s+reading\s+note[.:：]?\*/i,
  ].freeze

  SINGLE_PARA_RX = /\A(?:\*\*English\s+summary[.:：]?\*\*|\*\*English\s+summary\*\*\s*[.:：]|English\s+summary[.:：]|\*English\s+reading\s+note[.:：]?\*)/i
  HEADING_START_RX = /\A(?:\#{1,6}\s+English\s+(?:Summary|Takeaway)\b|.*(?:\{\#|\bid=["'])(?:en-summary|english-takeaway)\b)/i
  STOP_HEADING_OR_SOURCE_RX = /\A(?:\#{1,6}\s+(?!English\s+(?:Summary|Takeaway)\b)|来源[：:]|\*\*想请教[：:])/i

  def self.has_banned?(text)
    s = text.to_s
    BANNED_PATTERNS.any? { |rx| s.match?(rx) }
  end

  def self.strip_blocks(text)
    normalized = text.to_s.gsub("\r\n", "\n").strip
    return normalized if normalized.empty?

    paras = normalized.split(/\n[ \t]*\n+/)
    kept = []
    skip_section = false

    paras.each do |para|
      trimmed = para.strip
      if skip_section
        if trimmed.match?(STOP_HEADING_OR_SOURCE_RX)
          skip_section = false
        else
          next
        end
      end

      if trimmed.match?(HEADING_START_RX)
        skip_section = true
        next
      end

      next if trimmed.match?(SINGLE_PARA_RX)

      # 处理单换行粘连场景（如 "中文行\n**English summary:** foo"）
      sub_lines = para.rstrip.split("\n")
      kept_lines = sub_lines.reject { |ln| ln.strip.match?(SINGLE_PARA_RX) }
      next if kept_lines.empty?

      kept << kept_lines.join("\n").rstrip
    end

    kept.join("\n\n").strip
  end

  def self.run_selftest!
    sample_forum = <<~MD
      这是中文正文第一段，讲 ADS1298 时钟同步。

      **想请教：**你在双片同步时遇到过拍频吗？

      **English summary:** ETH Zürich's open-source BioGAP-Ultra synchronizes two ADS1298 chips via a shared 2.048 MHz clock.

      来源：[原始资料](https://arxiv.org/abs/2508.13728)
    MD
    cleaned_forum = strip_blocks(sample_forum)
    raise "SELFTEST FAIL: forum summary not stripped" if has_banned?(cleaned_forum)
    raise "SELFTEST FAIL: forum source line lost" unless cleaned_forum.include?("来源：[原始资料]")
    raise "SELFTEST FAIL: forum Chinese body lost" unless cleaned_forum.include?("讲 ADS1298 时钟同步")

    sample_single_nl = "中文行说明。\n**English summary:** Single newline attached.\n来源：[原文](https://example.org)"
    cleaned_single_nl = strip_blocks(sample_single_nl)
    raise "SELFTEST FAIL: single-newline summary not stripped" if has_banned?(cleaned_single_nl)
    raise "SELFTEST FAIL: single-newline Chinese line lost" unless cleaned_single_nl.include?("中文行说明。") && cleaned_single_nl.include?("来源：[原文]")

    sample_heading = <<~MD
      四、人体电安全红线。

      # English Summary for Global Builders {#en-summary}

      Shrinking an 8-16 channel front-end fails in physical layout.

      - Pick ADS1298
      - Enforce isolation

      来源：[原文](https://example.org)
    MD
    cleaned_heading = strip_blocks(sample_heading)
    raise "SELFTEST FAIL: heading block not stripped" if has_banned?(cleaned_heading)
    raise "SELFTEST FAIL: bullet under heading leaked" if cleaned_heading.include?("Pick ADS1298")
    raise "SELFTEST FAIL: source after heading lost" unless cleaned_heading.include?("来源：[原文]")

    clean_post = "纯中文实验记录，提及 ADS1298 与 English 术语表，但不含摘要块。\n\n来源：[仓库](https://example.org)"
    raise "SELFTEST FAIL: clean post falsely flagged" if has_banned?(clean_post)
    raise "SELFTEST FAIL: clean post mutated" unless strip_blocks(clean_post) == clean_post

    puts "✓ strip-forum-english-summaries.rb selftest PASSED (forum colon block, single-newline variant, #en-summary section, and clean-post preservation verified)"
  end
end

if ARGV.include?("--selftest")
  V2bioEnglishSummaryStripper.run_selftest!
  exit 0
end

unless defined?(Story)
  warn "ERROR: 非 --selftest 模式必须通过 `bundle exec rails runner` 执行"
  exit 2
end

mode = :dry_run
backup_path = nil
only_ids = nil

ARGV.each do |arg|
  case arg
  when "--dry-run"
    mode = :dry_run
  when "--apply"
    mode = :apply
  when /\A--backup-verified=(.+)\z/
    backup_path = Regexp.last_match(1).strip
  when /\A--only=(.+)\z/
    only_ids = Regexp.last_match(1).split(",").map(&:strip).reject(&:empty?)
  else
    warn "未知参数: #{arg}"
    exit 2
  end
end

if mode == :apply
  if backup_path.nil? || !File.file?(backup_path) || File.size(backup_path) < 4096
    warn "ERROR: --apply 模式必须提供有效的 SQLite 备份文件路径 --backup-verified=<path>"
    exit 2
  end
end

scope = Story.where(is_deleted: false).order(:id)
scope = scope.where(short_id: only_ids) if only_ids

targets = []
scope.find_each do |story|
  desc = story.description.to_s
  next unless V2bioEnglishSummaryStripper.has_banned?(desc)

  cleaned = V2bioEnglishSummaryStripper.strip_blocks(desc)
  if V2bioEnglishSummaryStripper.has_banned?(cleaned)
    warn "ERROR: 帖子 #{story.short_id} 清理后仍残留英文摘要特征，中止操作"
    exit 1
  end
  if cleaned.empty?
    warn "ERROR: 帖子 #{story.short_id} 清理后正文为空，中止操作"
    exit 1
  end
  targets << { story: story, before: desc, after: cleaned }
end

report = {
  mode: mode.to_s,
  scanned_stories: scope.count,
  matched_stories: targets.size,
  updated_stories: 0,
  items: [],
}

if mode == :apply && targets.any?
  ActiveRecord::Base.transaction do
    targets.each do |entry|
      story = entry[:story]
      story.description = entry[:after]
      rendered_html = story.generated_markeddown_description
      # 使用 update_columns 仅刷新正文、渲染 HTML 与时间戳，避免触发历史发帖校验或改动作者/时间顺序
      story.update_columns(
        description: entry[:after],
        markeddown_description: rendered_html
      )
      if defined?(StoryText)
        st_text = StoryText.find_by(id: story.id)
        if st_text
          # 仅当旧 body 就是旧帖子正文副本（由导入器写入）时才同步剥离；严禁覆写外链抓回的独立网页全文缓存
          attrs = { description: entry[:after] }
          if st_text.body.to_s.strip == entry[:before].strip
            attrs[:body] = entry[:after]
          end
          st_text.update!(attrs)
        else
          StoryText.create!(id: story.id, title: story.title, description: entry[:after])
        end
      end
      report[:updated_stories] += 1
      report[:items] << {
        short_id: story.short_id,
        title: story.title,
        before_bytes: entry[:before].bytesize,
        after_bytes: entry[:after].bytesize,
      }
    end
  end
else
  targets.each do |entry|
    story = entry[:story]
    report[:items] << {
      short_id: story.short_id,
      title: story.title,
      before_bytes: entry[:before].bytesize,
      after_bytes: entry[:after].bytesize,
    }
  end
end

puts JSON.pretty_generate(report)
