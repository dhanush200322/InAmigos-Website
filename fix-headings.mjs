import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

html = html.replace(/<div class="hero-card-text">\s*<h4>5000\+<\/h4>/g, '<div class="hero-card-text">\n                        <h2>5000+</h2>');
html = html.replace(/<h4 >Address<\/h4>/g, '<h3 >Address</h3>');
html = html.replace(/<h4 >Email<\/h4>/g, '<h3 >Email</h3>');
html = html.replace(/<h4 >Phone<\/h4>/g, '<h3 >Phone</h3>');
html = html.replace(/<h4>Quick Links<\/h4>/g, '<h2>Quick Links</h2>');
html = html.replace(/<h4>Resources<\/h4>/g, '<h2>Resources</h2>');

fs.writeFileSync('index.html', html);
console.log('Headings updated');

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.hero-card-text h4/g, '.hero-card-text h2');
css = css.replace(/\.contact-info-item h4/g, '.contact-info-item h3');
css = css.replace(/\.footer-links h4/g, '.footer-links h2');

fs.writeFileSync('style.css', css);
console.log('CSS headings updated');

