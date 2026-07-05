import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

if (!css.includes('overflow-wrap: break-word;')) {
    css = css.replace(/body {/g, 'body {\n  overflow-wrap: break-word;\n  word-break: break-word;');
    fs.writeFileSync('style.css', css);
}

console.log('Text overflow updated');
