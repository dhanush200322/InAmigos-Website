import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.footer \{\n  background: var\(--dark\);\n  color: var\(--light\);\n  padding: 80px 0 60px;\n\}/g, `.footer {
  background: var(--dark);
  color: var(--light);
  padding: 100px 0 60px;
}`);

css = css.replace(/\.footer-about p \{\n  color: #94A3B8;\n  margin-top: 1rem;\n  margin-bottom: 1\.5rem;\n\}/g, `.footer-about p {
  color: #94A3B8;
  margin-top: 24px;
  margin-bottom: 32px;
}`);

css = css.replace(/\.footer-links h2 \{\n  font-size: 20px;\n  font-weight: 600;\n  color: var\(--white\);\n  margin-bottom: 1\.5rem;\n\}/g, `.footer-links h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 32px;
}`);

css = css.replace(/\.footer-links li \{\n  margin-bottom: 0\.8rem;\n\}/g, `.footer-links li {
  margin-bottom: 16px;
}`);

css = css.replace(/\.footer-bottom \{\n  text-align: center;\n  font-size: 15px;\n  margin-top: 60px;\n  padding-top: 2rem;\n  border-top: 1px solid rgba\(255, 255, 255, 0\.1\);\n  color: #94A3B8;\n  \/\* font-size removed \*\/\n\}/g, `.footer-bottom {
  text-align: center;
  font-size: 15px;
  margin-top: 80px;
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #94A3B8;
}`);

fs.writeFileSync('style.css', css);
console.log('Footer updated');
