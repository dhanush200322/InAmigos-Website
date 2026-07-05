import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.btn-secondary {/g, '.btn-secondary {\n  color: #128c74; /* WCAG AA Contrast */\n  border-color: #128c74;');
css = css.replace(/\.btn-outline {/g, '.btn-outline {\n  color: #128c74; /* WCAG AA Contrast */\n  border-color: #128c74;');

fs.writeFileSync('style.css', css);
console.log('Buttons accessibility updated');
