import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

if (!css.includes('overflow-x: hidden;')) {
    css = css.replace(/body {/g, 'html, body {\n  overflow-x: hidden;\n}\n\nbody {');
    fs.writeFileSync('style.css', css);
}

console.log('Overflow updated');
