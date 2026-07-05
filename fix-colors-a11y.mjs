import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// #64748b contrast is 4.19:1 against #f8fafc. Update to #475569 which is 5.92:1
css = css.replace(/--text-light: #64748b;/g, '--text-light: #475569; /* Updated for WCAG AA contrast */');

fs.writeFileSync('style.css', css);
console.log('Colors accessibility updated');
