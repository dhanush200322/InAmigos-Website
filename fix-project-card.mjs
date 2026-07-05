import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

if (!css.includes('flex-direction: column; /* project-card */')) {
    css = css.replace(/\.project-card {/g, '.project-card {\n  display: flex;\n  flex-direction: column; /* project-card */');
}

if (!css.includes('.project-content {')) {
    css += `
.project-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}
`;
}

fs.writeFileSync('style.css', css);
console.log('Project card updated');
