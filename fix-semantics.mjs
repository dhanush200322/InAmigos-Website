import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

html = html.replace(/<div class="project-card">/g, '<article class="project-card">');
html = html.replace(/<\/div>\s*<!-- Project/g, '</article>\n                        <!-- Project');
// Let's be careful. Let's replace the closing div of project-card.
// A simpler way:
html = html.replace(/<div class="project-card">([\s\S]*?)<\/div>\s*<\/div>/g, (match) => {
    // wait, this is risky. Let's just do it manually.
});

