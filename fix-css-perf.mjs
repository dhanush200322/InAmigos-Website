import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Fix skip-link animation
css = css.replace(/\.skip-link {[\s\S]*?top: -100px;/g, (match) => {
    return match.replace('top: -100px;', 'transform: translateY(-100%);\n  top: 0;');
});
css = css.replace(/transition: top 0.3s ease;/g, 'transition: transform 0.3s ease;');
css = css.replace(/\.skip-link:focus {\n  top: 0;/g, '.skip-link:focus {\n  transform: translateY(0);');

// Fix scroll-progress animation
css = css.replace(/\.scroll-progress {\n  position: fixed;\n  top: 0;\n  left: 0;\n  height: 4px;\n  background: var\(--primary\);\n  z-index: 10000;\n  transition: width 0.1s ease-out;\n}/g, `.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  width: 100%;
  background: var(--primary);
  z-index: 10000;
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 0.1s ease-out;
  will-change: transform;
}`);

// Add hardware acceleration to commonly transformed elements
css = css.replace(/\.impact-card:hover {/g, '.impact-card {\n  will-change: transform, box-shadow;\n}\n.impact-card:hover {');
css = css.replace(/\.project-card:hover {/g, '.project-card {\n  will-change: transform, box-shadow;\n}\n.project-card:hover {');
css = css.replace(/\.gallery-item:hover img {/g, '.gallery-item img {\n  will-change: transform;\n}\n.gallery-item:hover img {');

fs.writeFileSync('style.css', css);
console.log('CSS perf updated');
