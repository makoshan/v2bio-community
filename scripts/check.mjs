#!/usr/bin/env node
/**
 * v2bio 必红静态检查门禁 (mstack bootstrap #3)
 * 覆盖：Token 正负双向校验（含全部定制视图）、Gwern 编译产物校验、本机路径/IP/硬编码凭据泄露校验、SUBREPOS.lock 校验
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const REQUIRED_TOKENS = [
  '--v2bio-paper-bg',
  '--v2bio-surface',
  '--v2bio-subtle',
  '--v2bio-border',
  '--v2bio-fg',
  '--v2bio-accent',
  '--v2bio-bench-bg',
];

const REQUIRED_WIKI_OUTPUTS = [
  'wiki/_site/index.html',
  'wiki/_site/en/index.html',
  'wiki/_site/about.html',
  'wiki/_site/biohci/cross-donning/index.html',
  'wiki/_site/biohci/glossary/index.html',
  'wiki/_site/biohci/afe-and-electrodes/index.html',
  'wiki/_site/biohci/catalog/index.html',
  'wiki/_site/biohci/emg-canon/index.html',
  'wiki/_site/sequences/wrist-semg-manual/index.html',
  'wiki/_site/weekly/index.html',
  'wiki/_site/weekly/flexemg/index.html',
  'wiki/_site/weekly/issue-001/index.html',
  'wiki/_site/weekly/issue-002/index.html',
  'wiki/_site/weekly/issue-003/index.html',
  'wiki/_site/weekly/issue-004/index.html',
  'wiki/_site/static/css/head.css',
  'wiki/_site/static/css/v2bio-wiki.css',
  'wiki/_site/static/js/extracts.js',
  'wiki/_site/static/js/sidenotes.js',
  'wiki/_site/static/js/v2bio-wiki-ui.js',
];

function scanCustomStyleTokens(cssContent, viewContents) {
  const errors = [];
  for (const tok of REQUIRED_TOKENS) {
    if (!cssContent.includes(tok)) {
      errors.push(`Missing required semantic token in CSS: ${tok}`);
    }
  }
  const hexRegex = /(?:color|background|background-color|border|border-color|fill|stroke)\s*:\s*#[0-9a-fA-F]{3,8}\b/gi;
  const inlineStyleRegex = /\sstyle\s*=\s*["']/i;
  const inlineLocaleRegex = /@v2_lang\s*==|\bis_en\s*\?/;
  for (const { name, text } of viewContents) {
    const hits = text.match(hexRegex);
    if (hits && hits.length > 0) {
      errors.push(`Hardcoded hex color in view ${name}: ${hits.join(', ')}`);
    }
    if (inlineStyleRegex.test(text)) {
      errors.push(`Inline style attribute forbidden in view ${name} (move to v2bio_magazine.css)`);
    }
    if (inlineLocaleRegex.test(text)) {
      errors.push(`Inline locale ternary forbidden in view ${name} (use v2bio_t / v2bio_en?)`);
    }
    if (!text.includes('v2bio-')) {
      errors.push(`View ${name} does not consume any v2bio-* semantic classes/tokens`);
    }
  }
  return errors;
}

function parseV2bioUiYaml(yamlText) {
  const map = new Map();
  let section = null;
  let item = null;
  for (const rawLine of yamlText.split(/\r?\n/)) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    const secMatch = rawLine.match(/^([a-z0-9_]+):\s*$/);
    if (secMatch) {
      section = secMatch[1];
      item = null;
      continue;
    }
    const itemMatch = rawLine.match(/^  ([a-z0-9_]+):\s*$/);
    if (itemMatch && section) {
      item = itemMatch[1];
      map.set(`${section}.${item}`, {});
      continue;
    }
    const langMatch = rawLine.match(/^    (zh|en):\s*(.+)$/);
    if (langMatch && section && item) {
      const fullKey = `${section}.${item}`;
      const cur = map.get(fullKey) || {};
      cur[langMatch[1]] = langMatch[2].trim();
      map.set(fullKey, cur);
    }
  }
  return map;
}

function validateV2bioDictionary(yamlText, consumerFiles) {
  const errors = [];
  const dict = parseV2bioUiYaml(yamlText);
  if (dict.size === 0) {
    return ['Empty or unparseable forum/config/v2bio_ui.yml'];
  }
  for (const [k, langs] of dict.entries()) {
    if (!langs.zh || !langs.en) {
      errors.push(`Incomplete zh/en pair in v2bio_ui.yml for key '${k}'`);
    }
  }
  const callRegex = /\bv2bio_t\(\s*["']([a-z0-9_.]+)["']/g;
  let totalRefs = 0;
  for (const { name, text } of consumerFiles) {
    let m;
    while ((m = callRegex.exec(text)) !== null) {
      totalRefs += 1;
      const key = m[1];
      const entry = dict.get(key);
      if (!entry || !entry.zh || !entry.en) {
        errors.push(`Missing v2bio_ui.yml zh/en translation for '${key}' referenced in ${name}`);
      }
    }
  }
  if (totalRefs === 0) {
    errors.push('No v2bio_t(...) calls found across custom views/controllers');
  }
  return errors;
}

function scanPrivacyAndSecrets(files) {
  const errors = [];
  const homePrefix = '/' + 'Users/';
  const tmpPrefix = '/' + 'private/tmp';
  const demoPw = '(?:password|secret_key_base|gate_passphrase)\\s*(?::|=)\\s*["\'][^"\']{6,}["\']';
  const pwRegex = new RegExp(demoPw, 'i');

  const leakPatterns = [
    { label: 'macOS home path', test: (s) => s.includes(homePrefix) },
    { label: 'private tmp path', test: (s) => s.includes(tmpPrefix) },
    { label: 'tailnet domain', test: (s) => /\.ts\.net\b/.test(s) },
    { label: 'LAN IP', test: (s) => /\b192\.168\.\d+\.\d+\b/.test(s) },
    { label: 'hardcoded secret/password literal', test: (s) => pwRegex.test(s) },
  ];

  for (const f of files) {
    if (!fs.existsSync(f)) {
      errors.push(`Missing required audited file: ${path.relative(REPO_ROOT, f)}`);
      continue;
    }
    const text = fs.readFileSync(f, 'utf8');
    for (const pat of leakPatterns) {
      if (pat.test(text)) {
        errors.push(`Security/Privacy leak (${pat.label}) in ${path.relative(REPO_ROOT, f)}`);
      }
    }
  }
  return errors;
}

function validateRemoteUrl(name, remoteUrl) {
  const trimmed = (remoteUrl || '').trim();
  const homePrefix = '/' + 'Users/';
  if (!trimmed) {
    return [`Empty git origin remote for subrepo ${name}`];
  }
  if (
    trimmed.includes(homePrefix) ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('file://') ||
    !/^(https:\/\/|git@|ssh:\/\/)/.test(trimmed)
  ) {
    return [`Non-portable local git remote for ${name}: ${trimmed}`];
  }
  return [];
}

function evaluateUpstreamTrees(upMap, forumMap, allowedModified) {
  const errors = [];
  for (const [rel, upSha] of upMap.entries()) {
    if (!forumMap.has(rel)) {
      errors.push(`Upstream Lobsters file missing from forum tree (use git add -f): forum/${rel}`);
      continue;
    }
    if (!allowedModified.has(rel) && forumMap.get(rel) !== upSha) {
      errors.push(`Zero-touch violation: upstream file modified outside overlay: forum/${rel}`);
    }
  }
  return errors;
}

function validateLayoutAlignmentGuards({ magazineCss, readingCss, wikiCss, letterpressCss, pressWikiCss = '' }) {
  const errors = [];
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const mag = stripComments(magazineCss);
  const read = stripComments(readingCss);
  const wiki = stripComments(wikiCss);
  const press = stripComments(letterpressCss);
  const pressWiki = stripComments(pressWikiCss);

  const expectMatch = (content, regex, msg) => {
    if (!regex.test(content)) {
      errors.push(msg);
    }
  };

  expectMatch(
    mag,
    /body\s*\{[^}]*display\s*:\s*block\s*;/s,
    'v2bio_magazine.css must reset body display: block (prevents Lobsters flex gap under masthead)'
  );
  expectMatch(
    mag,
    /#inside\.v2bio-layout\s*\{[^}]*margin\s*:\s*(?:0|\S+\s+0(?:\s+\S+)?|\S+\s+0\s+\S+\s+0)\s*;/s,
    'v2bio_magazine.css must qualify #inside.v2bio-layout with zero horizontal margin (beats Lobsters #inside margin-left: 36px)'
  );
  expectMatch(
    mag,
    /#inside\.v2bio-single-col\s*\{[^}]*margin\s*:\s*(?:\S+\s+auto(?:\s+\S+)?|\S+\s+auto\s+\S+\s+auto)\s*;/s,
    'v2bio_magazine.css must qualify #inside.v2bio-single-col with auto horizontal margin (beats Lobsters #inside)'
  );
  expectMatch(
    mag,
    /footer\.v2bio-footer\s*\{[^}]*padding\s*:\s*(?:0|\S+\s+0(?:\s+\S+)?|\S+\s+0\s+\S+\s+0)\s*;/s,
    'v2bio_magazine.css must reset footer.v2bio-footer horizontal padding to 0 (beats Lobsters footer padding: 2em 0.5em)'
  );
  expectMatch(
    mag,
    /footer\.v2bio-footer\s+nav\s+a\s*\{[^}]*padding-left\s*:\s*0\s*;/s,
    'v2bio_magazine.css must reset footer.v2bio-footer nav a padding-left: 0'
  );
  expectMatch(
    mag,
    /ol\.stories\.list\s+li\.story\.v2bio-story-row[^{]*\{[^}]*display\s*:\s*grid\s*;/s,
    'v2bio_magazine.css must qualify ol.stories.list li.story.v2bio-story-row with display: grid (beats Lobsters mobile display: table)'
  );
  expectMatch(
    mag,
    /ol\.stories\.list\s+li\.story\.v2bio-story-row\s+\.comments_label\s*\{[^}]*display\s*:\s*block\s*;/s,
    'v2bio_magazine.css must keep mobile .comments_label visible on story rows'
  );
  expectMatch(
    read,
    /body:has\(main\s+\.v2bio-entry\)\s*\{[^}]*padding-inline\s*:\s*clamp\(16px,\s*4vw,\s*48px\)/s,
    'v2bio_reading.css must use clamp(16px, 4vw, 48px) padding-inline to match forum/wiki masthead width'
  );
  expectMatch(
    wiki,
    /header\.v2bio-mast\s*\{[^}]*margin\s*:\s*0\s*!important\s*;/s,
    'v2bio-wiki.css must zero header.v2bio-mast margin (beats Gwern header margin: 2rem)'
  );
  expectMatch(
    wiki,
    /header\.v2bio-reader-head\s*\{[^}]*margin\s*:\s*0\s+0\s+\d+px\s+0\s*!important\s*;/s,
    'v2bio-wiki.css must zero header.v2bio-reader-head horizontal margin (beats Gwern header margin: 2rem)'
  );
  expectMatch(
    press,
    /body:has\(\.press-head\)\s*\{[^}]*box-sizing\s*:\s*border-box\s*;[^}]*padding\s*:\s*0\s+clamp\(16px,\s*4vw,\s*48px\)/s,
    'letterpress.css must use box-sizing: border-box and clamp(16px, 4vw, 48px) on body:has(.press-head) to match forum/wiki masthead width'
  );
  expectMatch(
    wiki,
    /\.manual-contents\s+ol\s*>\s*li\s*\{[^}]*display\s*:\s*list-item\s*!important\s*;/s,
    'v2bio-wiki.css must restore display: list-item !important on .manual-contents ol > li (beats Gwern display: flow-root)'
  );
  expectMatch(
    wiki,
    /#page-metadata\.v2bio-meta-strip\s+\.page-metadata-fields\s*\{[^}]*justify-content\s*:\s*flex-start\s*!important\s*;/s,
    'v2bio-wiki.css must left-align #page-metadata.v2bio-meta-strip .page-metadata-fields'
  );
  expectMatch(
    pressWiki,
    /body\.press-weekly-archive\s+main\s*\{[^}]*max-width\s*:\s*none\s*;/s,
    'forum/public/press/wiki.css must keep body.press-weekly-archive main flush (max-width: none) with the 1144px masthead'
  );
  expectMatch(
    mag,
    /ul\.user_tree\.noparent\s*\{[^}]*padding-left\s*:\s*0\s*;/s,
    'v2bio_magazine.css must zero left padding on top-level ul.user_tree.noparent'
  );
  expectMatch(
    wiki,
    /#markdownBody\s+\.link-icon-hook[\s\S]*?#markdownBody\s+\.indicator-hook[\s\S]*?span\.date-range\s+sub\s*\{[^}]*display\s*:\s*none\s*!important\s*;/s,
    'v2bio-wiki.css must hide Gwern .link-icon-hook, .indicator-hook, and span.date-range sub'
  );
  expectMatch(
    pressWiki,
    /#markdownBody\s+\.link-icon-hook[\s\S]*?#markdownBody\s+\.indicator-hook[\s\S]*?span\.date-range\s+sub[\s\S]*?#back-to-top\s*\{[^}]*display\s*:\s*none\s*!important\s*;/s,
    'forum/public/press/wiki.css must hide Gwern .link-icon-hook, .indicator-hook, span.date-range sub, and #back-to-top'
  );
  expectMatch(
    pressWiki,
    /body:is\([^)]*\.press-weekly-archive[^)]*\)\s*:is\(#TOC,#page-metadata\)\s*\{[^}]*display\s*:\s*none\s*;/s,
    'forum/public/press/wiki.css must hide #TOC on .press-weekly-archive'
  );
  expectMatch(
    pressWiki,
    /#markdownBody\s+table\s+col\s*\{[^}]*width\s*:\s*auto\s*!important\s*;/s,
    'forum/public/press/wiki.css must override Pandoc equal-width table col widths with width: auto !important'
  );
  expectMatch(
    wiki,
    /html,\s*body\.v2bio-wiki-body\s*\{[^}]*--GW-body-background-color\s*:\s*var\(--paper\)[^}]*--background-color\s*:\s*var\(--paper\)/s,
    'v2bio-wiki.css must override --GW-body-background-color and --background-color to var(--paper) on html'
  );
  expectMatch(
    wiki,
    /--GW-table-zebra-stripe-alternate-row-background-color\s*:\s*transparent\s*;/s,
    'v2bio-wiki.css must disable Gwern table zebra-stripe background (transparent on paper)'
  );
  expectMatch(
    pressWiki,
    /html:has\(\.press-wiki\)\s*\{[^}]*--GW-body-background-color\s*:\s*var\(--paper\)[^}]*--background-color\s*:\s*var\(--paper\)/s,
    'forum/public/press/wiki.css must override --GW-body-background-color and --background-color to var(--paper) on html:has(.press-wiki)'
  );
  return errors;
}

function validateEditorialCleanliness(files) {
  const errors = [];
  const banned = [
    {
      label: 'trailing English summary block',
      rx: /(\*\*English\s+summary[.:：]?\*\*|\*\*English\s+summary\*\*\s*[.:：]|(?:^|\n)\s*English\s+summary[.:：])/im,
    },
    { label: 'English Summary/Takeaway heading in Chinese doc', rx: /^#{1,6}\s+English\s+(?:Summary|Takeaway)\b/im },
    { label: 'English summary anchor in Chinese doc', rx: /(?:\{#|\bid=["'])(?:en-summary|english-takeaway)\b/i },
    { label: 'inline English reading note', rx: /\*English\s+reading\s+note[.:：]?\*/i },
    { label: 'internal drafting/AI-search diary in published prose', rx: /写这篇草稿时|这篇备忘(?:最初)?动笔前|During\s+drafting,?\s+an\s+automated\s+AI|AI\s*摘要(?:的)?现场翻车|AI\s*错接线表/i },
  ];
  for (const { name, text } of files) {
    for (const rule of banned) {
      const m = text.match(rule.rx);
      if (m) {
        errors.push(`Editorial cleanliness violation (${rule.label}) in ${name}: '${m[0]}'`);
      }
    }
  }
  return errors;
}

function validateGitignoreContract(gitignoreText) {
  const errors = [];
  const lines = gitignoreText.split(/\r?\n/);
  const requiredIgnored = ['/data/', '/forum/vendor/bundle/', '/wiki/_site/', '/wiki/build/.cache/'];
  for (const rule of requiredIgnored) {
    if (!lines.includes(rule)) {
      errors.push(`.gitignore missing required monorepo ignore rule: ${rule}`);
    }
  }
  if (lines.includes('*') && !lines.includes('!design/**')) {
    errors.push('.gitignore uses wildcard * without unignoring design/**');
  }
  return errors;
}

function runSelftest() {
  const goodCss = REQUIRED_TOKENS.map((t) => `${t}: 1;`).join('\n');
  if (scanCustomStyleTokens(goodCss, [{ name: 'bad.erb', text: '<div class="v2bio-box" style="color: #ff0000">x</div>' }]).length === 0) {
    console.error('SELFTEST FAIL: hardcoded hex color was NOT caught');
    process.exit(2);
  }
  if (scanCustomStyleTokens(goodCss, [{ name: 'empty.erb', text: '<div>plain</div>' }]).length === 0) {
    console.error('SELFTEST FAIL: missing positive v2bio-* token usage was NOT caught');
    process.exit(2);
  }
  if (scanCustomStyleTokens(goodCss, [{ name: 'inline.erb', text: '<div class="v2bio-box" style="margin: 0">x</div>' }]).length === 0) {
    console.error('SELFTEST FAIL: inline style attribute was NOT caught');
    process.exit(2);
  }
  if (scanCustomStyleTokens(goodCss, [{ name: 'ternary.erb', text: '<div class="v2bio-box"><%= @v2_lang == "en" ? "A" : "B" %></div>' }]).length === 0) {
    console.error('SELFTEST FAIL: inline locale ternary was NOT caught');
    process.exit(2);
  }
  if (validateV2bioDictionary('nav:\n  login:\n    zh: "登录"\n    en: "Login"\n', [{ name: 'bad_ref.erb', text: '<%= v2bio_t("nav.missing") %>' }]).length === 0) {
    console.error('SELFTEST FAIL: missing v2bio_ui.yml key reference was NOT caught');
    process.exit(2);
  }
  if (validateRemoteUrl('origin', '/' + 'Users/' + 'alice/local-clone').length === 0) {
    console.error('SELFTEST FAIL: local filesystem git remote was NOT caught');
    process.exit(2);
  }
  if (validateGitignoreContract('/data/\n').length === 0) {
    console.error('SELFTEST FAIL: .gitignore missing monorepo cache ignore rules was NOT caught');
    process.exit(2);
  }
  if (evaluateUpstreamTrees(new Map([['app/models/user.rb', 'aaa']]), new Map(), new Set()).length === 0) {
    console.error('SELFTEST FAIL: missing upstream file was NOT caught');
    process.exit(2);
  }
  if (evaluateUpstreamTrees(new Map([['app/models/user.rb', 'aaa']]), new Map([['app/models/user.rb', 'bbb']]), new Set()).length === 0) {
    console.error('SELFTEST FAIL: unauthorized upstream modification was NOT caught');
    process.exit(2);
  }
  const badAlign = validateLayoutAlignmentGuards({
    magazineCss: '/* body { display: block; } */ #inside.v2bio-layout { margin: 26px 10px 0; } footer.v2bio-footer { padding: 14px 10px 0; } ol.stories.list li.story.v2bio-story-row { display: table; }',
    readingCss: 'body:has(main .v2bio-entry) { padding-inline: clamp(16px, 4.5vw, 64px); }',
    wikiCss: 'body.v2bio-wiki-body header.v2bio-mast { display: flex !important; }',
    letterpressCss: 'body:has(.press-head) { max-width: 1240px; padding: 0 4.5vw 36px; }',
    pressWikiCss: 'body.press-weekly-archive main { max-width: 1030px; }',
  });
  if (badAlign.length !== 22) {
    console.error(`SELFTEST FAIL: layout alignment negative probe expected 22 errors, got ${badAlign.length}`);
    process.exit(2);
  }
  const badEditorial = validateEditorialCleanliness([
    {
      name: 'bad-weekly.md',
      text: '# 顺手记一笔：写这篇草稿时 AI 摘要的现场翻车\n**English summary.** During drafting, an automated AI search summary failed.\n',
    },
    {
      name: 'bad-afe.md',
      text: '# English Summary for Global Builders {#en-summary}\n**English summary:** Colon variant in forum note.\n',
    },
  ]);
  if (badEditorial.length < 5) {
    console.error(`SELFTEST FAIL: editorial cleanliness negative probe expected >=5 errors, got ${badEditorial.length}`);
    process.exit(2);
  }
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v2bio-check-'));
  const leakFile = path.join(tmpDir, 'leak.rb');
  const leakKey = ['pass', 'word'].join('');
  fs.writeFileSync(leakFile, `User.new(${leakKey}: "hardcoded-secret-123")`, 'utf8');
  const pathFile = path.join(tmpDir, 'path.md');
  fs.writeFileSync(pathFile, '/' + 'Users/' + 'alice/secret', 'utf8');
  const errPw = scanPrivacyAndSecrets([leakFile]);
  const errPath = scanPrivacyAndSecrets([pathFile]);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  if (errPw.length === 0 || errPath.length === 0) {
    console.error('SELFTEST FAIL: password or home-path negative probe was NOT caught');
    process.exit(2);
  }
  console.log('✓ check.mjs selftest passed (all negative probes turned RED as expected)');
}

function runMainScan() {
  const allErrors = [];

  const gitignoreFile = path.join(REPO_ROOT, '.gitignore');
  if (!fs.existsSync(gitignoreFile)) {
    allErrors.push('Missing top-level .gitignore');
  } else {
    allErrors.push(...validateGitignoreContract(fs.readFileSync(gitignoreFile, 'utf8')));
  }

  const lockFile = path.join(REPO_ROOT, 'UPSTREAM.lock');
  if (!fs.existsSync(lockFile)) {
    allErrors.push('Missing UPSTREAM.lock recording lobsters & gwern upstream baselines');
  } else {
    const lockText = fs.readFileSync(lockFile, 'utf8');
    if (!lockText.includes('lobsters_fork_base=') || !lockText.includes('gwern_latest_fetched=')) {
      allErrors.push('UPSTREAM.lock missing required lobsters_fork_base or gwern_latest_fetched keys');
    }
  }

  for (const remoteName of ['origin', 'lobsters-upstream', 'gwern-upstream']) {
    try {
      const remoteUrl = execFileSync('git', ['-C', REPO_ROOT, 'remote', 'get-url', remoteName], { encoding: 'utf8' }).trim();
      allErrors.push(...validateRemoteUrl(remoteName, remoteUrl));
    } catch {
      allErrors.push(`Missing required git remote '${remoteName}' in monorepo`);
    }
  }

  // 强校验 Lobsters 上游文件零缺失（同时对比已提交 HEAD:forum 与当前 git index）且仅允许白名单内钩子文件变动
  try {
    const parseLsTree = (raw) => {
      const m = new Map();
      for (const line of raw.trim().split(/\r?\n/)) {
        if (!line) continue;
        const tabIdx = line.indexOf('\t');
        const meta = line.slice(0, tabIdx).trim().split(/\s+/);
        m.set(line.slice(tabIdx + 1), meta[2]);
      }
      return m;
    };
    const upMap = parseLsTree(
      execFileSync('git', ['-C', REPO_ROOT, 'ls-tree', '-r', 'lobsters-upstream/main'], {
        encoding: 'utf8',
        maxBuffer: 16 * 1024 * 1024,
      })
    );
    const headMap = parseLsTree(
      execFileSync('git', ['-C', REPO_ROOT, 'ls-tree', '-r', 'HEAD:forum'], {
        encoding: 'utf8',
        maxBuffer: 16 * 1024 * 1024,
      })
    );
    const idxTree = execFileSync('git', ['-C', REPO_ROOT, 'ls-files', '-s', 'forum'], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    });
    const idxMap = new Map();
    for (const line of idxTree.trim().split(/\r?\n/)) {
      if (!line) continue;
      const tabIdx = line.indexOf('\t');
      const meta = line.slice(0, tabIdx).trim().split(/\s+/);
      idxMap.set(line.slice(tabIdx + 1).slice('forum/'.length), meta[1]);
    }
    const allowedModified = new Set([
      '.ruby-version',
      'CLAUDE.md',
      'Gemfile',
      'Gemfile.lock',
      'config/routes.rb',
      'public/apple-touch-icon-144.png',
      'public/apple-touch-icon.png',
    ]);
    allErrors.push(...evaluateUpstreamTrees(upMap, idxMap, allowedModified));
    // 若当前无暂存 forum/ 变更，同时校验已入库 HEAD:forum
    const stagedForum = execFileSync('git', ['-C', REPO_ROOT, 'diff', '--cached', '--name-only', '--', 'forum'], { encoding: 'utf8' }).trim();
    if (!stagedForum) {
      allErrors.push(...evaluateUpstreamTrees(upMap, headMap, allowedModified));
    }
  } catch (err) {
    allErrors.push(`Failed upstream overlay verification against lobsters-upstream/main: ${err.message}`);
  }

  const cssPath = path.join(REPO_ROOT, 'forum/app/assets/stylesheets/v2bio_magazine.css');
  if (!fs.existsSync(cssPath)) {
    allErrors.push('Missing v2bio_magazine.css');
  } else {
    const cssText = fs.readFileSync(cssPath, 'utf8');
    const customViews = [
      'forum/app/views_v2bio/layouts/application.html.erb',
      'forum/app/views_v2bio/layouts/_v2bio_sidebar.html.erb',
      'forum/app/views_v2bio/home/index.html.erb',
      'forum/app/views_v2bio/stories/_listdetail.html.erb',
      'forum/app/views_v2bio/stories/show.html.erb',
      'forum/app/views_v2bio/about/about.html.erb',
      'forum/app/views_v2bio/safety_gate/show.html.erb',
      'forum/app/views_v2bio/users/show.html.erb',
      'forum/app/views_v2bio/users/tree.html.erb',
      'forum/app/views_v2bio/users/_invitationform.html.erb',
      'forum/app/views_v2bio/invitations/build.html.erb',
      'forum/app/views_v2bio/login/index.html.erb',
      'forum/app/views_v2bio/search/index.html.erb',
    ].map((rel) => ({
      name: rel,
      text: fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8'),
    }));
    allErrors.push(...scanCustomStyleTokens(cssText, customViews));

    const readingCssPath = path.join(REPO_ROOT, 'forum/app/assets/stylesheets/v2bio_reading.css');
    const wikiCssPath = path.join(REPO_ROOT, 'wiki/static/css/v2bio-wiki.css');
    const letterpressCssPath = path.join(REPO_ROOT, 'forum/public/press/letterpress.css');
    const pressWikiCssPath = path.join(REPO_ROOT, 'forum/public/press/wiki.css');
    allErrors.push(
      ...validateLayoutAlignmentGuards({
        magazineCss: cssText,
        readingCss: fs.existsSync(readingCssPath) ? fs.readFileSync(readingCssPath, 'utf8') : '',
        wikiCss: fs.existsSync(wikiCssPath) ? fs.readFileSync(wikiCssPath, 'utf8') : '',
        letterpressCss: fs.existsSync(letterpressCssPath) ? fs.readFileSync(letterpressCssPath, 'utf8') : '',
        pressWikiCss: fs.existsSync(pressWikiCssPath) ? fs.readFileSync(pressWikiCssPath, 'utf8') : '',
      })
    );

    const dictPath = path.join(REPO_ROOT, 'forum/config/v2bio_ui.yml');
    if (!fs.existsSync(dictPath)) {
      allErrors.push('Missing forum/config/v2bio_ui.yml');
    } else {
      const controllerFile = 'forum/app/controllers/safety_gate_controller.rb';
      const helperFile = 'forum/app/helpers/v2bio_i18n_helper.rb';
      const dictConsumers = [
        ...customViews,
        { name: controllerFile, text: fs.readFileSync(path.join(REPO_ROOT, controllerFile), 'utf8') },
        { name: helperFile, text: fs.readFileSync(path.join(REPO_ROOT, helperFile), 'utf8') },
      ];
      allErrors.push(...validateV2bioDictionary(fs.readFileSync(dictPath, 'utf8'), dictConsumers));
    }
  }

  for (const rel of REQUIRED_WIKI_OUTPUTS) {
    const abs = path.join(REPO_ROOT, rel);
    if (!fs.existsSync(abs)) {
      allErrors.push(`Missing compiled Gwern Wiki artifact: ${rel}`);
    } else if (fs.statSync(abs).size < 500) {
      allErrors.push(`Compiled Gwern Wiki artifact suspiciously small (<500B): ${rel}`);
    }
  }

  const filesToAudit = [
    'DESIGN.md',
    'AGENTS.md',
    'README.md',
    'UPSTREAM.lock',
    'gateway.mjs',
    'scripts/ctl.sh',
    'scripts/sync-upstream.sh',
    'scripts/check-all.sh',
    'scripts/check.mjs',
    'scripts/verify-rendered-pages.mjs',
    'scripts/deploy/preflight-release.sh',
    'scripts/deploy/strip-forum-english-summaries.rb',
    'forum/script/import_posts.rb',
    '.claude/skills/verify-v2bio/scripts/qa.sh',
    '.claude/skills/v2bio-editorial-studio/SKILL.md',
    '.claude/skills/v2bio-editorial-studio/scripts/check_style.py',
    '.claude/skills/v2bio-editorial-studio/scripts/render_prompt.py',
    '.claude/skills/v2bio-editorial-studio/examples/golden/README.md',
    'forum/config/application.rb',
    'forum/config/database.v2bio.yml',
    'forum/config/v2bio_ui.yml',
    'forum/config/initializers/v2bio_overlay.rb',
    'forum/config/routes/v2bio.rb',
    'forum/app/helpers/v2bio_i18n_helper.rb',
    'forum/public/v2bio-hover.js',
    'forum/script/seed_v2bio.rb',
    'forum/app/controllers/safety_gate_controller.rb',
    'forum/app/views_v2bio/layouts/application.html.erb',
    'forum/app/views_v2bio/layouts/_v2bio_sidebar.html.erb',
    'forum/app/views_v2bio/home/index.html.erb',
    'forum/app/views_v2bio/stories/_listdetail.html.erb',
    'forum/app/views_v2bio/stories/show.html.erb',
    'forum/app/views_v2bio/about/about.html.erb',
    'forum/app/views_v2bio/safety_gate/show.html.erb',
    'forum/app/views_v2bio/users/show.html.erb',
    'forum/app/views_v2bio/users/tree.html.erb',
    'forum/app/views_v2bio/users/_invitationform.html.erb',
    'forum/app/views_v2bio/invitations/build.html.erb',
    'forum/app/views_v2bio/login/index.html.erb',
    'forum/app/views_v2bio/search/index.html.erb',
    'wiki/static/css/v2bio-wiki.css',
    'wiki/static/js/v2bio-wiki-ui.js',
    'wiki/index.md',
    'wiki/en.md',
    'wiki/about.md',
    'wiki/biohci/glossary.md',
    'wiki/biohci/cross-donning.md',
    'wiki/biohci/afe-and-electrodes.md',
    'wiki/biohci/catalog.md',
    'wiki/sequences/wrist-semg-manual.md',
    'wiki/weekly/issue-001.md',
  ].map((rel) => path.join(REPO_ROOT, rel));

  const editorialDirs = [
    path.join(REPO_ROOT, 'wiki/weekly'),
    path.join(REPO_ROOT, 'wiki/biohci'),
    path.join(REPO_ROOT, 'wiki/sequences'),
  ];
  const editorialFiles = [
    path.join(REPO_ROOT, 'wiki/weekly.md'),
    path.join(REPO_ROOT, 'wiki/index.md'),
    path.join(REPO_ROOT, 'wiki/about.md'),
  ];
  for (const dir of editorialDirs) {
    if (fs.existsSync(dir)) {
      for (const entry of fs.readdirSync(dir).sort()) {
        if (entry.endsWith('.md')) {
          editorialFiles.push(path.join(dir, entry));
        }
      }
    }
  }
  allErrors.push(
    ...validateEditorialCleanliness(
      editorialFiles
        .filter((f) => fs.existsSync(f))
        .map((f) => ({ name: path.relative(REPO_ROOT, f), text: fs.readFileSync(f, 'utf8') }))
    )
  );

  allErrors.push(...scanPrivacyAndSecrets(filesToAudit));

  if (allErrors.length > 0) {
    console.error('✗ v2bio check FAILED:');
    for (const e of allErrors) {
      console.error(`  - ${e}`);
    }
    process.exit(1);
  }

  console.log(`✓ v2bio check PASSED (${REQUIRED_WIKI_OUTPUTS.length} Wiki targets + 5 views + secrets/privacy clean)`);
}

if (process.argv.includes('--selftest')) {
  runSelftest();
}
runMainScan();
