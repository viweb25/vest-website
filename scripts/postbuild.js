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

console.log('Postbuild static setup completed successfully.');
