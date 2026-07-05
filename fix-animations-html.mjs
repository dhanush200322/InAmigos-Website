import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

// Add scroll progress
if (!html.includes('<div class="scroll-progress">')) {
    html = html.replace(/<body>/g, '<body>\n    <div class="scroll-progress"></div>');
}

// Add back to top
if (!html.includes('id="back-to-top"')) {
    html = html.replace(/<script type="module" src="script\.js"><\/script>\n<\/body>/g, '    <button id="back-to-top" aria-label="Back to top"><i class="fas fa-arrow-up"></i></button>\n    <script type="module" src="script.js"></script>\n</body>');
}

fs.writeFileSync('index.html', html);
console.log('HTML updated for animations');
