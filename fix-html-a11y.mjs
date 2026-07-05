import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

// 1. Add Skip Link
if (!html.includes('class="skip-link"')) {
    html = html.replace('<body>', '<body>\n    <a href="#main-content" class="skip-link">Skip to main content</a>');
}

// 2. Add <main>
if (!html.includes('<main id="main-content">')) {
    html = html.replace('<!-- Hero Section -->', '<main id="main-content">\n    <!-- Hero Section -->');
    html = html.replace('<!-- Footer -->', '</main>\n\n    <!-- Footer -->');
}

// 3. Hamburger ARIA
html = html.replace(/<button class="hamburger" aria-label="Toggle Navigation">/g, '<button class="hamburger" aria-label="Toggle Navigation" aria-expanded="false" aria-controls="nav-menu">');
html = html.replace(/<nav class="nav-menu">/g, '<nav class="nav-menu" id="nav-menu" aria-label="Main Navigation">');

// 4. aria-hidden on icons
html = html.replace(/<i class="(fas|fab) ([^"]+)"><\/i>/g, '<i class="$1 $2" aria-hidden="true"></i>');

// 5. Social Links ARIA
html = html.replace(/<a href="([^"]*facebook[^"]*)" target="_blank" rel="noopener noreferrer" class="social-link">/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">');
html = html.replace(/<a href="([^"]*instagram[^"]*)" target="_blank" rel="noopener noreferrer" class="social-link">/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">');

// 6. Fix Alt Text for Gallery
html = html.replace(/alt="Gallery 1"/g, 'alt="Volunteers providing educational materials to children"');
html = html.replace(/alt="Gallery 2"/g, 'alt="Community health camp organized by volunteers"');
html = html.replace(/alt="Gallery 3"/g, 'alt="Tree plantation drive in local community"');
html = html.replace(/alt="Gallery 4"/g, 'alt="Youth skill development workshop"');
html = html.replace(/alt="Gallery 5"/g, 'alt="Environmental awareness campaign"');
html = html.replace(/alt="Gallery 6"/g, 'alt="Volunteers distributing relief materials"');

fs.writeFileSync('index.html', html);
console.log('HTML accessibility fixed');
