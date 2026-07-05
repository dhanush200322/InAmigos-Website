import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/#projects \.grid-3 \{\n  gap: 36px;\n\}/g, '');
css = css.replace(/\.impact \.grid-4 \{\n  gap: 30px;\n\}/g, '');
css = css.replace(/\.cert-section \.grid-3 \{\n  gap: 32px;\n\}/g, '');

css = css.replace(/\.grid-2 \{ gap: 28px; \}/g, '.grid-2, .grid-3, .grid-4 { gap: 24px; }');
css = css.replace(/\.grid-2, \.grid-3, \.grid-4 \{ gap: 24px; grid-template-columns: 1fr; \}/g, '.grid-2, .grid-3, .grid-4 { gap: 20px; grid-template-columns: 1fr; }');

fs.writeFileSync('style.css', css);
console.log('Gaps updated');
