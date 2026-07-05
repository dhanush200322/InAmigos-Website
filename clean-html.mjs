import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

// Volunteer btn
html = html.replace(/<a([^>]*?)class="btn btn-outline" style="color: white; border-color: white;"([^>]*?)>/g, '<a$1class="btn btn-outline"$2>');

// Contact section styles
html = html.replace(/style="margin-bottom: 2rem; color: #64748B;"/g, '');
html = html.replace(/style="margin-bottom: 0\.2rem;"/g, '');
html = html.replace(/style="color: #64748B; font-size: 0\.95rem;"/g, '');

// Footer logo (we will let it inherit or target it in CSS if we want)
html = html.replace(/class="logo" style="color: var\(--white\);"/g, 'class="logo footer-logo"');

fs.writeFileSync('index.html', html);
