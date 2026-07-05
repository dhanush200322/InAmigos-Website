import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.volunteer \{\n  background: linear-gradient\(135deg, var\(--primary\), var\(--primary-dark\)\) !important;\n  color: var\(--white\);\n  text-align: center;\n  position: relative;\n  overflow: hidden;\n\}/g, `.volunteer {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark)) !important;
  color: var(--white);
  text-align: center;
  position: relative;
  overflow: hidden;
  padding: 140px 0;
}`);

// Increase top spacing above gallery -> We can add `padding-top: 140px;` to `#gallery` or its `.gallery-grid` has `gap: 32px` now.
// Let's also check gallery rows gap
css = css.replace(/\.gallery-grid \{\n  display: grid;\n  grid-template-columns: repeat\(4, 1fr\);\n  gap: 24px;\n\}/g, `.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}`);

// Add some spacing to the CTA text in Volunteer
css = css.replace(/\.volunteer p \{\n  max-width: 600px;\n  margin: 0 auto 2rem;\n  font-size: 1\.1rem;\n  color: rgba\(255, 255, 255, 0\.9\);\n\}/g, `.volunteer p {
  max-width: 600px;
  margin: 0 auto 48px;
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
}`);

fs.writeFileSync('style.css', css);
console.log('Volunteer padding updated');
