import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/text-align: center;\n\s*}\n\s*\.hero-cta {\n\s*justify-content: center;/g, "text-align: left;\n  }\n\n  .hero-cta {\n    justify-content: flex-start;");

fs.writeFileSync('style.css', css);
console.log('Fixed hero mobile alignment');
