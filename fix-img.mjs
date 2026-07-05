import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');
if (!css.includes('img {\n  max-width: 100%;\n  height: auto;\n}')) {
  css = `img {
  max-width: 100%;
  height: auto;
}
` + css;
  fs.writeFileSync('style.css', css);
}
