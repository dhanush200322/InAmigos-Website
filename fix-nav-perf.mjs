import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Change left: -100% to transform: translateX(-100%) and left: 0 to transform: translateX(0)
css = css.replace(/left: -100%;/g, 'left: 0;\n    transform: translateX(-100%);\n    will-change: transform;');
css = css.replace(/\.nav-menu\.active {\n    left: 0;/g, '.nav-menu.active {\n    transform: translateX(0);');

fs.writeFileSync('style.css', css);
console.log('Nav CSS perf updated');
