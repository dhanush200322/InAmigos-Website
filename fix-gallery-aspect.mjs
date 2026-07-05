import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

if (!css.includes('aspect-ratio: 4/3;') || css.match(/\.gallery-item {[\s\S]*?aspect-ratio/)) {
    css = css.replace(/\.gallery-item {/g, '.gallery-item {\n  aspect-ratio: 4/3;');
    fs.writeFileSync('style.css', css);
}

console.log('Gallery aspect ratio updated');
