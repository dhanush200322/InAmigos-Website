import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

if (!css.includes('prefers-reduced-motion')) {
    css += `\n
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  html {
    scroll-behavior: auto !important;
  }
}
`;
    fs.writeFileSync('style.css', css);
}

let html = fs.readFileSync('index.html', 'utf-8');
// Check for empty hrefs or #
// All valid links check
html = html.replace(/href="#"/g, 'href="#main-content"');

fs.writeFileSync('index.html', html);
console.log('QA fixes applied');
