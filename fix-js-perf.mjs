import fs from 'fs';

let js = fs.readFileSync('script.js', 'utf-8');

js = js.replace(/scrollProgress\.style\.width = \`\$\{progress\}%\`;/g, 'scrollProgress.style.transform = `scaleX(${progress / 100})`;');

fs.writeFileSync('script.js', js);
console.log('JS perf updated');
