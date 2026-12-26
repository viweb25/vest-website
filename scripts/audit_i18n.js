const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_DIR = path.join(ROOT, 'src/i18n/locales');
const PHRASEBOOKS_DIR = path.join(ROOT, 'src/i18n/phrasebooks');
const OUT_DIR = path.join(ROOT, 'out');

const NON_DEFAULT_LANGS = ['ta', 'de', 'es', 'ar', 'fr', 'zh', 'ja', 'ko', 'nl', 'pt', 'it'];
const ALL_LANGS = ['en', ...NON_DEFAULT_LANGS];

const BRAND_OR_PROPER = new Set([
  'VEST', 'VEST Innovations', 'VEST INNOVATIONS', 'VEST Innovation', 'VI WebSync',
  'CompactDAQ', 'CompactRIO', 'PXI', 'LabVIEW', 'TestStand', 'DIAdem', 'VeriStand',
  'FlexRIO', 'FlexLogger', 'InstrumentStudio', 'RepairSync', 'LPGConnect', 'VEST ERP',
  'MATLAB', 'Simulink', 'Python', 'ONNX', 'TensorRT', 'AWS', 'GCP', 'Modbus',
  'CAN', 'CAN-FD', 'PROFINET', 'EtherCAT', 'OPC UA', 'SCPI', 'VISA', 'GPIB',
  'Siemens', 'Allen-Bradley', 'Omron', 'Mitsubishi', 'Schneider Electric',
  'EN', 'TA', 'DE', 'ES', 'AR', 'FR', 'ZH', 'JA', 'KO', 'NL', 'PT', 'IT',
  'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker',
  'Gmail', 'Outlook', 'Zoho', 'iCloud', 'Trustpilot', 'Google', 'GitHub',
  'WhatsApp', 'LinkedIn', 'Facebook', 'Instagram', 'YouTube', 'X',
  'ISO 26262', 'API', 'SDK', 'JSON', 'XML', 'SQL', 'TDMS', 'CSV', 'PDF', 'HTML',
]);

function flattenKeys(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (item && typeof item === 'object') Object.assign(out, flattenKeys(item, `${key}[${idx}]`));
        else out[`${key}[${idx}]`] = item;
      });
    } else if (v && typeof v === 'object') {
      Object.assign(out, flattenKeys(v, key));
    } else {
      out[key] = v;
    }
  }
  return out;
}

function norm(s) {
  return String(s || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasWrongScript(lang, val) {
  if (lang !== 'ar' && /[\u0600-\u06FF]/.test(val)) return 'arabic';
  if (lang !== 'ta' && /[\u0B80-\u0BFF]/.test(val)) return 'tamil';
  if (lang !== 'ko' && /[\uAC00-\uD7AF]/.test(val)) return 'korean';
  if (lang !== 'ja' && /[\u3040-\u30FF]/.test(val)) return 'kana';
  if (!['zh', 'ja'].includes(lang) && /[\u4E00-\u9FFF]/.test(val)) return 'cjk';
  return null;
}

let hasErrors = false;

console.log('=== 1. Locale Key Parity Audit (12 languages) ===');
const enFlat = flattenKeys(JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'en.json'), 'utf8')));
const enKeys = Object.keys(enFlat);
for (const lang of NON_DEFAULT_LANGS) {
  const flat = flattenKeys(JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, `${lang}.json`), 'utf8')));
  const missing = enKeys.filter((k) => !(k in flat));
  const extra = Object.keys(flat).filter((k) => !(k in enFlat));
  const status = missing.length === 0 && extra.length === 0 ? 'OK' : 'FAIL';
  if (status === 'FAIL') hasErrors = true;
  console.log(`  ${lang.toUpperCase()}: ${Object.keys(flat).length}/${enKeys.length} keys | missing=${missing.length} | extra=${extra.length} [${status}]`);
}

console.log('\n=== 2. Phrasebook Purity & Mixed-Script Audit ===');
const pbMaps = {};
for (const lang of NON_DEFAULT_LANGS) {
  const dict = JSON.parse(fs.readFileSync(path.join(PHRASEBOOKS_DIR, `${lang}.json`), 'utf8'));
  const wrongScript = [];
  const keySet = new Set();
  for (const [k, v] of Object.entries(dict)) {
    const ws = hasWrongScript(lang, v);
    if (ws) wrongScript.push({ k, reason: ws });
    const nk = norm(k);
    keySet.add(nk.toLowerCase());
    const stripped = nk.replace(/[:!?.,…]+$/, '').trim().toLowerCase();
    if (stripped) keySet.add(stripped);
  }
  pbMaps[lang] = { count: Object.keys(dict).length, keySet };
  if (wrongScript.length > 0) hasErrors = true;
  console.log(`  ${lang.toUpperCase()}: ${pbMaps[lang].count} phrases | mixedScriptEntries=${wrongScript.length}`);
  if (wrongScript.length > 0) console.log('   ->', wrongScript.slice(0, 5));
}

console.log('\n=== 3. Animated & Client-Controlled Translation Guard Audit ===');
const animGuards = [
  'components/about/Philosophy.tsx',
  'components/animations/SplitScrollHeadline.tsx',
  'components/engineering/EngineeringWorkflow.tsx',
  'components/projects/HelixRibbonHero.tsx',
  'app/services/systems/plc-automation/page.tsx',
];
for (const rel of animGuards) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ok = src.includes('data-no-translate="true"') && src.includes('translatePhrase');
  if (!ok) hasErrors = true;
  console.log(`  ${rel}: ${ok ? 'OK (protected + translatePhrase)' : 'FAIL'}`);
}

if (fs.existsSync(OUT_DIR)) {
  console.log('\n=== 4. Built Static HTML & SEO Validation ===');
  const skipDirs = new Set(['_next', ...NON_DEFAULT_LANGS, 'images', 'models', 'videos']);
  const htmlFiles = [];
  function walk(dir, rel = '') {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) {
        if (!rel && skipDirs.has(e.name)) continue;
        walk(full, r);
      } else if (e.name.endsWith('.html') && !['404.html', '_not-found.html'].includes(e.name)) {
        htmlFiles.push(full);
      }
    }
  }
  walk(OUT_DIR);

  const uniqueStrings = new Set();
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ');
    for (const raw of html.split(/<[^>]+>/g)) {
      const t = norm(
        raw.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
      );
      if (!t || t.length < 2 || !/[A-Za-z]{2,}/.test(t)) continue;
      if (/^(https?:|mailto:|tel:|\/)/i.test(t) || /^\S+@\S+\.\S+$/.test(t) || /^\+?[\d\s().-]+$/.test(t)) continue;
      if (/[\u0B80-\u0BFF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0600-\u06FF]/.test(t)) continue;
      if (BRAND_OR_PROPER.has(t)) continue;
      uniqueStrings.add(t);
    }
  }

  const list = [...uniqueStrings];
  console.log(`  Scanned ${htmlFiles.length} English static HTML pages -> ${list.length} unique translatable strings`);
  for (const lang of NON_DEFAULT_LANGS) {
    const { keySet } = pbMaps[lang];
    const miss = list.filter((s) => !keySet.has(s.toLowerCase()) && !keySet.has(s.replace(/[:!?.,…]+$/, '').trim().toLowerCase()));
    const pct = (((list.length - miss.length) / list.length) * 100).toFixed(1);
    console.log(`  ${lang.toUpperCase()}: ${list.length - miss.length}/${list.length} (${pct}%) covered | missing=${miss.length}`);
  }

  const sitemapXml = fs.readFileSync(path.join(OUT_DIR, 'sitemap.xml'), 'utf8');
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  const allSitemapRoots = NON_DEFAULT_LANGS.every(
    (l) => sitemapXml.includes(`https://vestinnovations.com/${l}<`) || sitemapXml.includes(`https://vestinnovations.com/${l}/<`)
  );
  if (!allSitemapRoots) hasErrors = true;
  console.log(`  sitemap.xml: ${locCount} URLs | all 12 languages present=${allSitemapRoots}`);
}

process.exit(hasErrors ? 1 : 0);
