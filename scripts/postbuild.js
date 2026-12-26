const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');

if (!fs.existsSync(outDir)) {
  console.log('out directory not found, skipping postbuild.');
  process.exit(0);
}

// 1. Copy .htaccess to out/.htaccess
const htaccessSrc = path.join(__dirname, '..', '.htaccess');
const htaccessDest = path.join(outDir, '.htaccess');
if (fs.existsSync(htaccessSrc)) {
  fs.copyFileSync(htaccessSrc, htaccessDest);
  console.log('Copied .htaccess to out/.htaccess');
}

// 2. Ensure each directory in out has an index.html if a corresponding [name].html exists
// (e.g. out/blogs.html -> out/blogs/index.html)
// This prevents Apache 403 Forbidden on Hostinger when requesting directories with trailing slashes.
const entries = fs.readdirSync(outDir, { withFileTypes: true });
for (const entry of entries) {
  if (entry.isDirectory()) {
    const dirName = entry.name;
    const htmlFile = path.join(outDir, `${dirName}.html`);
    const indexFile = path.join(outDir, dirName, 'index.html');

    if (fs.existsSync(htmlFile)) {
      fs.copyFileSync(htmlFile, indexFile);
      console.log(`Created directory index: ${dirName}/index.html from ${dirName}.html`);
    }
  }
}

// 3. Patch initial SSR <html lang="en"> (and dir="rtl" for Arabic) across localized static exports
const NON_DEFAULT_LANGS = ['ta', 'de', 'es', 'ar', 'fr', 'zh', 'ja', 'ko', 'nl', 'pt', 'it'];
function patchHtmlLangAttributes(filePath, lang) {
  let html = fs.readFileSync(filePath, 'utf8');
  const replacement = lang === 'ar' ? `<html lang="ar" dir="rtl"` : `<html lang="${lang}"`;
  const updated = html.replace(/<html\b([^>]*?)\blang="en"([^>]*)>/i, (_, before, after) => {
    const combined = `${before}${after}`.replace(/\sdir="[^"]*"/i, '');
    return `${replacement}${combined}>`;
  });
  if (updated !== html) {
    fs.writeFileSync(filePath, updated, 'utf8');
  }
}

function walkHtmlFiles(dir, onFile) {
  if (!fs.existsSync(dir)) return;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walkHtmlFiles(full, onFile);
    else if (item.isFile() && item.name.endsWith('.html')) onFile(full);
  }
}

for (const lang of NON_DEFAULT_LANGS) {
  const topHtml = path.join(outDir, `${lang}.html`);
  if (fs.existsSync(topHtml)) patchHtmlLangAttributes(topHtml, lang);
  walkHtmlFiles(path.join(outDir, lang), (fp) => patchHtmlLangAttributes(fp, lang));
}

console.log('Postbuild static setup completed successfully.');
