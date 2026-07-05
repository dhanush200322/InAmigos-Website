import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.hero \{\n  min-height: 90vh;\n  display: flex;\n  align-items: center;\n  position: relative;\n  background: linear-gradient\(135deg, var\(--light\) 0%, rgba\(26, 188, 156, 0\.05\) 100%\) !important;\n  padding-top: 140px;\n\}/g, `.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  position: relative;
  background: linear-gradient(135deg, var(--light) 0%, rgba(26, 188, 156, 0.05) 100%) !important;
  padding-top: 180px;
  padding-bottom: 80px;
}`);

fs.writeFileSync('style.css', css);
console.log('Hero padding updated');
