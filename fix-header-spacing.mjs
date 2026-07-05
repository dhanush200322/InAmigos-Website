import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Fix subtitle
css = css.replace(/\.section-subtitle \{\n  color: var\(--primary\);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  font-size: 14px;\n  margin-bottom: 16px;\n  display: block;\n\}/g, `.section-subtitle {
  color: var(--primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 14px;
  margin-bottom: 16px;
  display: block;
}`);

// Fix paragraph in section header
css = css.replace(/\.section-header p \{\n  margin: 32px auto 0;\n\}/g, `.section-header p {
  margin: 24px auto 0;
}`);

// Fix section header bottom margin
css = css.replace(/\.section-header \{\n  text-align: center;\n  margin-bottom: 48px;\n\}/g, `.section-header {
  text-align: center;
  margin-bottom: 48px;
}`);

fs.writeFileSync('style.css', css);
console.log('Header spacing updated');
