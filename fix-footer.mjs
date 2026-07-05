import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(
  /\.footer-links a {\n  color: #94A3B8;\n  transition: var\(--transition\);\n}/g,
  `.footer-links a {
  color: var(--white);
  transition: var(--transition);
}`
);

fs.writeFileSync('style.css', css);
console.log('Fixed footer links');
