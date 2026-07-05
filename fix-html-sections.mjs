import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

// Fix about section
html = html.replace(/<section id="about" class="container reveal">/g, '<section id="about" class="reveal">\n        <div class="container">');
html = html.replace(/<div class="grid-2 align-center">/, '$&'); // Just to locate, wait, need to close div
html = html.replace(/<\/div>\n    <\/section>\n    <!-- Projects -->/g, '</div>\n        </div>\n    </section>\n    <!-- Projects -->');

// Fix projects section
html = html.replace(/<section id="projects" class="container reveal">/g, '<section id="projects" class="reveal">\n        <div class="container">');
html = html.replace(/<\/div>\n        <div style="text-align: center; margin-top: 40px;">\n            <a href="https:\/\/inamigosfoundation.org.in\/causes" class="btn btn-outline"><i class="fas fa-project-diagram" aria-hidden="true"><\/i> View All Projects<\/a>\n        <\/div>\n    <\/section>/g, '</div>\n        <div style="text-align: center; margin-top: 40px;">\n            <a href="https://inamigosfoundation.org.in/causes" class="btn btn-outline"><i class="fas fa-project-diagram" aria-hidden="true"></i> View All Projects</a>\n        </div>\n        </div>\n    </section>');

// Fix gallery section
html = html.replace(/<section class="container reveal">\n        <div class="section-header">/g, '<section class="reveal">\n        <div class="container">\n        <div class="section-header">');
html = html.replace(/<\/div>\n        <div style="text-align: center; margin-top: 40px;">\n            <a href="https:\/\/inamigosfoundation.org.in\/gallery" class="btn btn-outline"><i class="fas fa-image" aria-hidden="true"><\/i> View Full Gallery<\/a>\n        <\/div>\n    <\/section>/g, '</div>\n        <div style="text-align: center; margin-top: 64px;">\n            <a href="https://inamigosfoundation.org.in/gallery" class="btn btn-outline"><i class="fas fa-image" aria-hidden="true"></i> View Full Gallery</a>\n        </div>\n        </div>\n    </section>');

// Fix contact section
html = html.replace(/<section id="contact" class="container reveal">/g, '<section id="contact" class="reveal">\n        <div class="container">');
html = html.replace(/Donate Securely <i class="fas fa-heart" aria-hidden="true"><\/i>\n                <\/a>\n            <\/div>\n        <\/div>\n    <\/section>/g, 'Donate Securely <i class="fas fa-heart" aria-hidden="true"></i>\n                </a>\n            </div>\n        </div>\n        </div>\n    </section>');

fs.writeFileSync('index.html', html);
console.log('HTML sections updated');
