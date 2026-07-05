import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.nav-link:hover {\n  color: var\(--primary\);/g, '.nav-link:hover {\n  color: #128c74; /* WCAG AA */');

fs.writeFileSync('style.css', css);
console.log('Nav hover color updated');
