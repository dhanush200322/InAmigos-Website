import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(
  /\.gallery-item {\n  border-radius: var\(--radius-img\);\n  overflow: hidden;\n  box-shadow: var\(--shadow\);\n  cursor: pointer;\n  aspect-ratio: 1\/1;\n}/g,
  `.gallery-item {
  border-radius: var(--radius-img);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  aspect-ratio: 1/1;
  transition: var(--transition);
}

.gallery-item:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-5px);
}`
);

fs.writeFileSync('style.css', css);
console.log('Fixed gallery shadow');
