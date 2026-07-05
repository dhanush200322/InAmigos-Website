import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\/\* Scroll Progress Bar \*\/[\s\S]*?transition: width 0\.1s ease-out;\n}/g, `/* Scroll Progress Bar */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--primary);
  z-index: 9999;
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 0.1s ease-out;
  will-change: transform;
}`);

fs.writeFileSync('style.css', css);
console.log('Scroll progress CSS updated');
