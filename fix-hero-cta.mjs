import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');

// In 768px query:
css = css.replace(/  \.hero-cta \{\n    justify-content: center;\n    flex-direction: column;\n    width: 100%;\n  \}/g, `  .hero-cta {
    justify-content: center;
    flex-direction: row;
    width: 100%;
  }`);

css = css.replace(/  \.hero-cta \.btn \{\n    width: 100%;\n    height: 56px;\n    justify-content: center;\n  \}/g, `  .hero-cta .btn {
    height: 56px;
    justify-content: center;
  }`);

// In 576px query:
css = css.replace(/  \.hero-cta \{\n    margin-top: 24px;\n    gap: 16px;\n  \}/g, `  .hero-cta {
    margin-top: 24px;
    gap: 16px;
    flex-direction: column;
  }
  .hero-cta .btn {
    width: 100%;
  }`);

fs.writeFileSync('style.css', css);
