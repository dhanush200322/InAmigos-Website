import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.contact-grid \{\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 70px;\n\}/g, `.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}`);

css = css.replace(/#contact h2 \{\n  font-size: 52px;\n  font-weight: 700;\n\}/g, `#contact h2 {
  font-size: 52px;
  font-weight: 700;
  margin-bottom: 24px;
}
#contact > div > p {
  margin-bottom: 48px;
}`);

css = css.replace(/\.contact-info-item \{\n  display: flex;\n  gap: 1\.5rem;\n  margin-bottom: 36px;\n\}/g, `.contact-info-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 32px;
}`);

fs.writeFileSync('style.css', css);
console.log('Contact grid updated');
