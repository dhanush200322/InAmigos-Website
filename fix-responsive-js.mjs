import fs from 'fs';

let js = fs.readFileSync('script.js', 'utf-8');

// Update hamburger click logic
js = js.replace(
    /hamburger\.addEventListener\('click', \(\) => {\n            hamburger\.classList\.toggle\('active'\);\n            navMenu\.classList\.toggle\('active'\);\n        }\);/,
    `hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });`
);

// Update navLinks click logic
js = js.replace(
    /navLinks\.forEach\(link => {\n        link\.addEventListener\('click', \(\) => {\n            hamburger\.classList\.remove\('active'\);\n            navMenu\.classList\.remove\('active'\);\n        }\);\n    }\);/,
    `navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });`
);

fs.writeFileSync('script.js', js);
console.log('JS updated for body scroll lock');
