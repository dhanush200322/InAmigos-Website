import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Replace auto-fill with 4 columns
css = css.replace(/grid-template-columns: repeat\(auto-fill, minmax\(300px, 1fr\)\);/g, 'grid-template-columns: repeat(4, 1fr);');

// Add to 1024px media query (Tablet)
if (css.includes('@media (max-width: 1024px) {') && !css.includes('.gallery-grid { grid-template-columns: repeat(2, 1fr); }')) {
    css = css.replace(/@media \(max-width: 1024px\) {/, '@media (max-width: 1024px) {\n  .gallery-grid { grid-template-columns: repeat(2, 1fr); }');
}

// Add to 768px media query (Mobile)
if (css.includes('@media (max-width: 768px) {') && !css.includes('.gallery-grid { grid-template-columns: 1fr; }')) {
    css = css.replace(/@media \(max-width: 768px\) {/, '@media (max-width: 768px) {\n  .gallery-grid { grid-template-columns: 1fr; }');
}

fs.writeFileSync('style.css', css);
console.log('Gallery responsive CSS updated');
