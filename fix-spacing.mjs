import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.container \{\n  width: 100%;\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 80px;\n\}/g, `.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}`);

css = css.replace(/@media \(max-width: 1024px\) {[\s\S]*?\.container {\n    padding: 0 48px;\n  }/g, `@media (max-width: 1024px) {
  .container {
    padding: 0 24px;
  }`);

css = css.replace(/@media \(max-width: 768px\) {[\s\S]*?\.container {\n    padding: 0 24px;\n  }/g, `@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }`);

fs.writeFileSync('style.css', css);
console.log('Container sizing updated');
