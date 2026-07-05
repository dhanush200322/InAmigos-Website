import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');
let js = fs.readFileSync('script.js', 'utf-8');
let html = fs.readFileSync('index.html', 'utf-8');

// Optimize CSS Transitions
css = css.replace(/--transition: all 0.3s/g, '--transition: background-color 0.3s, color 0.3s, border-color 0.3s, transform 0.3s, box-shadow 0.3s');
css = css.replace(/transition: all /g, 'transition: background-color, color, border-color, transform, box-shadow, opacity ');

// Optimize JS Scroll Events
js = js.replace(/window.addEventListener\('scroll', updateScroll\);/g, `
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                updateScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });
`);

js = js.replace(/window.addEventListener\('scroll', \(\) => {[\s\S]*?if \(window.scrollY > 50\) {[\s\S]*?header.classList.add\('scrolled'\);[\s\S]*?} else {[\s\S]*?header.classList.remove\('scrolled'\);[\s\S]*?}[\s\S]*?}\);/g, `
    let headerTicking = false;
    window.addEventListener('scroll', () => {
        if (!headerTicking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                headerTicking = false;
            });
            headerTicking = true;
        }
    }, { passive: true });
`);

// Add fetchpriority high to hero
html = html.replace(/loading="eager"/g, 'loading="eager" fetchpriority="high"');

// Write back
fs.writeFileSync('style.css', css);
fs.writeFileSync('script.js', js);
fs.writeFileSync('index.html', html);

console.log('Performance improvements applied');
