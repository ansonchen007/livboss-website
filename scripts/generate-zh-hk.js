/**
 * Regenerates the Traditional Chinese (Hong Kong) locale from the Simplified
 * Chinese source using OpenCC (`s2hk`). Run this whenever the `zh-CN` content
 * changes so the `zh-hk` locale stays in sync.
 *
 *   npm run generate-zh-hk
 *
 * Generated artifacts:
 *   - locales/zh-HK/common.json              (from locales/zh-CN/common.json)
 *   - app/[locale]/health-center/<slug>/content-zh-hk.tsx (from content-zh.tsx)
 *
 * These files are committed; after editing the Simplified source, rerun this
 * script and review the diff. Hand-tweaks to generated files will be overwritten.
 */
const fs = require('fs');
const path = require('path');
const OpenCC = require('opencc-js');

const convert = OpenCC.Converter({ from: 'cn', to: 'hk' });
const root = path.resolve(__dirname, '..');

// Native language labels must stay in their own script, not be converted.
const languageLabels = { current: '繁', en: 'English', zh: '简体中文', 'zh-hk': '繁體中文', ja: '日本語' };

function deepConvert(value) {
  if (typeof value === 'string') return convert(value);
  if (Array.isArray(value)) return value.map(deepConvert);
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value)) out[key] = deepConvert(value[key]);
    return out;
  }
  return value;
}

function generateLocaleJson() {
  const srcPath = path.join(root, 'locales', 'zh-CN', 'common.json');
  const src = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
  const out = deepConvert(src);
  out.language = languageLabels;
  const destDir = path.join(root, 'locales', 'zh-HK');
  fs.mkdirSync(destDir, { recursive: true });
  fs.writeFileSync(path.join(destDir, 'common.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log('• locales/zh-HK/common.json');
}

function generateArticleContent() {
  const healthDir = path.join(root, 'app', '[locale]', 'health-center');
  const note = '// Auto-generated from content-zh.tsx by `npm run generate-zh-hk`. Do not edit directly.';
  for (const entry of fs.readdirSync(healthDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const srcFile = path.join(healthDir, entry.name, 'content-zh.tsx');
    if (!fs.existsSync(srcFile)) continue;
    const converted = convert(fs.readFileSync(srcFile, 'utf8'));
    const lines = converted.split('\n');
    // Keep any leading "use client" directive first so Next.js still treats
    // the module as a Client Component.
    const output = /^\s*['"]use client['"];?\s*$/.test(lines[0])
      ? [lines[0], note, ...lines.slice(1)].join('\n')
      : `${note}\n${converted}`;
    fs.writeFileSync(path.join(healthDir, entry.name, 'content-zh-hk.tsx'), output, 'utf8');
    console.log(`• app/[locale]/health-center/${entry.name}/content-zh-hk.tsx`);
  }
}

generateLocaleJson();
generateArticleContent();
console.log('Done. Review the diff before committing.');
