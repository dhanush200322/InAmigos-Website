import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');
css = css.replace(/\.btn \{\n    width: 100%;\n    height: 56px;\n  \}/g, `.hero-cta .btn {
    width: 100%;
    height: 56px;
    justify-content: center;
  }`);
fs.writeFileSync('style.css', css);
