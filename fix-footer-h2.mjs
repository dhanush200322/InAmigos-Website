import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.footer-links h2 {/g, '.footer-links h2 {\n  font-size: 20px;\n  font-weight: 600;');
css = css.replace(/\.contact-info-item h3 {/g, '.contact-info-item h3 {\n  font-size: 20px;\n  font-weight: 600;');

fs.writeFileSync('style.css', css);
