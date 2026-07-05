import fs from 'fs';

let js = fs.readFileSync('script.js', 'utf-8');

// Update hamburger click logic for ARIA and Escape key
js = js.replace(
    /hamburger\.addEventListener\('click', \(\) => {\n            hamburger\.classList\.toggle\('active'\);\n            navMenu\.classList\.toggle\('active'\);\n            document\.body\.classList\.toggle\('no-scroll'\);\n        }\);/,
    `hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
            hamburger.setAttribute('aria-expanded', isActive);
            if (isActive) {
                // Focus first link inside navMenu when opened, optional
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.focus();
            }
        });`
);

js = js.replace(
    /link\.addEventListener\('click', \(\) => {\n            hamburger\.classList\.remove\('active'\);\n            navMenu\.classList\.remove\('active'\);\n            document\.body\.classList\.remove\('no-scroll'\);\n        }\);/g,
    `link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
            hamburger.setAttribute('aria-expanded', 'false');
        });`
);

fs.writeFileSync('script.js', js);
console.log('JS accessibility updated');
