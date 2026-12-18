# typed: false
# v2bio 通用文稿与视频笔记导入器（支持 .zip / .jsonl / .csv / .md 文件或目录）
# 严格遵循导入规范：
#   1. 默认 --dry-run 只读预检（模型校验 + 标签存在性 + Keystore 按 id 幂等 + 标题/URL 查重）
#   2. 不伪造论坛用户、评论、额外点赞或历史发帖时间（统一使用真实当前发布时间）
#   3. --apply 事务写入 Story + StoryText（自动同步 SQLite FTS5 全文检索索引）

require "digest"
require "json"
require "open3"

raw_args = ARGV.dup
source_path = nil
mode = :dry_run
author_name = "mako"
only_ids = nil

raw_args.each do |arg|
  case arg
  when "--dry-run"
    mode = :dry_run
  when "--apply"
    mode = :apply
  when /\A--author=(.+)\z/
    author_name = Regexp.last_match(1).strip
  when /\A--only=(.+)\z/
    only_ids = Regexp.last_match(1).split(",").map(&:strip).reject(&:empty?)
  else
    source_path ||= arg
  end
end

if source_path.nil? || !File.exist?(source_path)
  warn "Usage: rails runner script/import_posts.rb <zip|jsonl|csv|md_dir> [--dry-run|--apply] [--author=mako] [--only=id1,id2]"
  exit 2
end

py_loader = <<~'PY'
import csv, io, json, pathlib, re, sys, zipfile

src = pathlib.Path(sys.argv[1])

def parse_md(text, stem):
    lines = text.strip().splitlines()
    title = ""
    short_id = None
    tags = []
    body_lines = []
    in_body = False
    # YAML frontmatter support for local video-to-article markdown
    if lines and lines[0].strip() == "---":
        end_idx = None
        for idx in range(1, len(lines)):
            if lines[idx].strip() == "---":
                end_idx = idx
                break
        if end_idx:
            for fl in lines[1:end_idx]:
                if ":" in fl:
                    k, v = fl.split(":", 1)
                    k, v = k.strip().lower(), v.strip().strip("'\"")
                    if k == "title":
                        title = v
                    elif k == "short_id":
                        short_id = v
                    elif k == "tags":
                        tags = [t.strip() for t in v.strip("[]").split(",") if t.strip()]
            body_lines = lines[end_idx + 1:]
            in_body = True
    if not in_body:
        sep_idx = None
        for idx, l in enumerate(lines):
            if l.startswith("# ") and not title:
                title = l[2:].strip()
            elif l.startswith(("标签：", "标签:", "Tags:", "tags:")):
                raw_t = re.split(r"[：:]", l, maxsplit=1)[1]
                tags = [t.strip() for t in raw_t.split(",") if t.strip()]
            elif l.strip() == "---":
                sep_idx = idx
                break
        body_lines = lines[sep_idx + 1:] if sep_idx is not None else [l for l in lines if not l.startswith("# ")]
    clean_id = re.sub(r"^\d+-", "", stem)
    return {
        "id": clean_id,
        "short_id": short_id,
        "title": title or clean_id,
        "tags": tags,
        "url": "",
        "description": "\n".join(body_lines).strip(),
    }

items = []
if zipfile.is_zipfile(src):
    with zipfile.ZipFile(src) as zf:
        names = set(zf.namelist())
        if "posts.jsonl" in names:
            for line in zf.read("posts.jsonl").decode("utf-8").splitlines():
                if line.strip():
                    items.append(json.loads(line))
        else:
            for name in sorted(names):
                if name.endswith(".md") and pathlib.Path(name).name.lower() != "readme.md":
                    items.append(parse_md(zf.read(name).decode("utf-8"), pathlib.Path(name).stem))
elif src.is_file() and src.suffix.lower() == ".jsonl":
    for line in src.read_text(encoding="utf-8").splitlines():
        if line.strip():
            items.append(json.loads(line))
elif src.is_file() and src.suffix.lower() == ".csv":
    with src.open(encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            row["tags"] = [t.strip() for t in (row.get("tags") or "").replace(";", ",").split(",") if t.strip()]
            items.append(row)
elif src.is_file() and src.suffix.lower() == ".md":
    items.append(parse_md(src.read_text(encoding="utf-8"), src.stem))
elif src.is_dir():
    jsonl_p = src / "posts.jsonl"
    if jsonl_p.exists():
        for line in jsonl_p.read_text(encoding="utf-8").splitlines():
            if line.strip():
                items.append(json.loads(line))
    else:
        for md_p in sorted(src.rglob("*.md")):
            if md_p.name.lower() != "readme.md":
                items.append(parse_md(md_p.read_text(encoding="utf-8"), md_p.stem))

print(json.dumps(items, ensure_ascii=False))
PY

stdout, stderr, status = Open3.capture3("python3", "-c", py_loader, File.expand_path(source_path))
unless status.success?
  warn "Failed to parse #{source_path}: #{stderr}"
  exit 1
end

records = JSON.parse(stdout)
if only_ids
  records.select! { |r| only_ids.include?(r["id"].to_s) }
end

if records.empty?
  warn "ERROR: 0 matching records found in #{source_path}"
  exit 1
end

author = User.find_by(username: author_name)
if author.nil? || !author.is_active?
  warn "ERROR: Author '#{author_name}' does not exist or is inactive (importer never creates synthetic users)."
  exit 1
end

existing_tags = Tag.all.index_by(&:tag)
summary = { ready: 0, created: 0, skip_idempotent: 0, skip_duplicate: 0, skip_withdrawn: 0, invalid: 0 }
rows_report = []
reserved_ids = records.filter_map { |record| record["short_id"] }.tally

run_proc = lambda do
  records.each_with_index do |rec, idx|
    ext_id = rec["id"].to_s.strip
    title = rec["title"].to_s.strip
    url = rec["url"].to_s.strip
    url = nil if url.empty?
    desc = rec["description"].to_s.strip
    tag_names = Array(rec["tags"]).map { |t| t.to_s.strip.downcase }.reject(&:empty?).uniq

    if ext_id.empty? || title.empty?
      summary[:invalid] += 1
      rows_report << [idx + 1, ext_id, "INVALID", "missing id or title", title]
      next
    end

    # 中文正文纯净门禁：禁止导入含文末英文摘要模块或 #en-summary 锚点的帖子
    editorial_banned = [
      /(\*\*English\s+summary[.:：]?\*\*|\*\*English\s+summary\*\*\s*[.:：]|(?:^|\n)\s*English\s+summary[.:：])/im,
      /^\#{1,6}\s+English\s+(?:Summary|Takeaway)\b/im,
      /(?:\{\#|\bid=["'])(?:en-summary|english-takeaway)\b/i,
      /\*English\s+reading\s+note[.:：]?\*/i,
    ]
    hit_editorial = editorial_banned.find { |rx| desc.match?(rx) }
    if hit_editorial
      summary[:invalid] += 1
      rows_report << [idx + 1, ext_id, "INVALID_EDITORIAL", "contains banned English summary block", title]
      next
    end

    missing_t = tag_names - existing_tags.keys
    if tag_names.empty? || missing_t.any?
      summary[:invalid] += 1
      rows_report << [idx + 1, ext_id, "INVALID_TAGS", "missing=#{missing_t.join(',')}", title]
      next
    end

    imp_key = "imp:#{Digest::SHA256.hexdigest(ext_id)[0, 24]}"
    bound_story_id = Keystore.value_for(imp_key)
    # 已导入的原帖即使撤回或清除，也应保留其导入记录；旧文包重跑不能重新发布。
    existing_bound = bound_story_id && Story.find_by(id: bound_story_id)
    if bound_story_id && (!existing_bound || existing_bound.is_gone?)
      summary[:skip_withdrawn] += 1
      rows_report << [idx + 1, ext_id, "SKIP_WITHDRAWN", "已撤回", title]
      next
    end
    # Wiki 索引可指定稳定短码，使新库和已有论坛共用同一个永久链接。
    requested_id = rec["short_id"]
    if requested_id
      owner = Story.find_by(short_id: requested_id)
      if !requested_id.is_a?(String) || !requested_id.match?(/\A[a-z0-9]{6}\z/) ||
          reserved_ids.fetch(requested_id) > 1 || (owner && owner.id != bound_story_id) ||
          (bound_story_id && !owner)
        summary[:invalid] += 1
        rows_report << [idx + 1, ext_id, "INVALID_PERMALINK", requested_id, title]
        next
      end
    end
    if existing_bound
      summary[:skip_idempotent] += 1
      rows_report << [idx + 1, ext_id, "SKIP_IDEMPOTENT", "/s/#{existing_bound.short_id}", title]
      next
    end

    norm_title = title.downcase
    dup_story = Story.where(is_deleted: false).find { |s| s.title.to_s.strip.downcase == norm_title }
    if dup_story.nil? && url.present?
      dup_story = Story.where(is_deleted: false, url: url).first
    end
    if dup_story
      if requested_id && dup_story.short_id != requested_id
        summary[:invalid] += 1
        rows_report << [idx + 1, ext_id, "CONFLICT", "/s/#{dup_story.short_id}", title]
        next
      end
      summary[:skip_duplicate] += 1
      rows_report << [idx + 1, ext_id, "SKIP_DUPLICATE", "/s/#{dup_story.short_id}", title]
      next
    end

    st = Story.new(
      user: author,
      title: title,
      url: url,
      description: desc,
      user_is_author: true,
      tags: tag_names.map { |n| existing_tags.fetch(n) }
    )

    unless st.valid?
      summary[:invalid] += 1
      rows_report << [idx + 1, ext_id, "INVALID_MODEL", st.errors.full_messages.join("; "), title]
      next
    end

    if mode == :apply
      st.save!
      st.update!(short_id: requested_id) if requested_id
      unless StoryText.exists?(id: st.id)
        StoryText.create!(
          id: st.id,
          title: st.title,
          description: st.description.to_s,
          body: st.description.to_s
        )
      end
      Keystore.put(imp_key, st.id)
      summary[:created] += 1
      rows_report << [idx + 1, ext_id, "CREATED", "/s/#{st.short_id} [#{tag_names.join(',')}]", title]
    else
      summary[:ready] += 1
      rows_report << [idx + 1, ext_id, "READY", "[#{tag_names.join(',')}]", title]
    end
  end
end

if mode == :apply
  ActiveRecord::Base.transaction do
    run_proc.call
    raise ActiveRecord::Rollback if summary[:invalid] > 0
  end
else
  run_proc.call
end

puts "=== v2bio Post Importer (#{mode.upcase}, author=@#{author.username}) ==="
rows_report.each do |num, eid, st_code, detail, ttl|
  printf "%02d | %-22s | %-15s | %-28s | %s\n", num, eid, st_code, detail, ttl
end
puts "--- Summary: #{summary.inspect} ---"
exit(summary[:invalid] > 0 ? 1 : 0)
