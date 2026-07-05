import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// 1. Update body font
css = css.replace(/font-family: 'Poppins', sans-serif;/g, "font-family: 'Poppins', 'Inter', sans-serif;");
css = css.replace(/line-height: 1\.7;/g, "line-height: 1.8;\n  font-size: 18px;\n  font-weight: 400;");

// 2. Replace Typography Section
const typographyStart = css.indexOf('/* Typography */');
const buttonsStart = css.indexOf('/* Buttons */');

const newTypography = `/* Typography */
h1, h2, h3, h4 {
  font-weight: 700;
  color: var(--dark);
}

h1 {
  font-size: 64px;
  line-height: 1.1;
  letter-spacing: -1px;
}

h2 {
  font-size: 48px;
  line-height: 1.2;
  margin-bottom: 24px;
}

h3 {
  font-size: 30px;
  font-weight: 600;
  margin-bottom: 18px;
}

p {
  color: var(--text-muted);
  max-width: 650px;
  line-height: 1.8;
}

.section-subtitle {
  color: var(--primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 14px;
  margin-bottom: 16px;
  display: block;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-header p {
  margin: 32px auto 0;
}

.small-text {
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
}

.caption-text {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.3px;
}
`;

css = css.substring(0, typographyStart) + newTypography + css.substring(buttonsStart);

// 3. Buttons
css = css.replace(/padding: 0 36px;\n  border-radius: 50px;\n  font-weight: 600;/g, "padding: 0 36px;\n  border-radius: 50px;\n  font-weight: 600;\n  font-size: 17px;\n  letter-spacing: 0.2px;");

// 4. Nav
css = css.replace(/\.nav-link {\n  font-weight: 500;/g, ".nav-link {\n  font-weight: 500;\n  font-size: 16px;\n  letter-spacing: 0.3px;");
css = css.replace(/\.nav-link:hover {\n  color: var\(--primary\);\n}/g, ".nav-link:hover {\n  color: var(--primary);\n  font-weight: 500;\n}\n.nav-link.active {\n  font-weight: 600;\n}");

// 5. Impact numbers
css = css.replace(/\.counter-number {\n  font-size: 3rem;/g, ".counter-number {\n  font-size: 56px;");
css = css.replace(/\.impact-card p {\n  color: var\(--dark\);\n  font-weight: 600;/g, ".impact-card p {\n  color: var(--dark);\n  font-weight: 500;\n  font-size: 16px;");

// 6. Project cards
css = css.replace(/\.project-title {\n  font-size: 1\.25rem;/g, ".project-title {\n  font-size: 24px;\n  font-weight: 600;");
css = css.replace(/\.project-desc {\n  color: var\(--text-muted\);\n  font-size: 0\.95rem;/g, ".project-desc {\n  color: var(--text-muted);\n  font-size: 16px;\n  line-height: 1.7;");

// 7. Contact section
css = css.replace(/\.contact-info-item h4 {\n  color: var\(--dark\);\n}/g, ".contact-info-item h4 {\n  color: var(--dark);\n  font-size: 20px;\n  font-weight: 600;\n}\n#contact h2 {\n  font-size: 52px;\n  font-weight: 700;\n}");
css = css.replace(/\.contact-info-item p {\n  color: var\(--text-muted\);\n}/g, ".contact-info-item p {\n  color: var(--text-muted);\n  font-size: 18px;\n  line-height: 1.8;\n}");

// 8. Footer
css = css.replace(/\.footer-logo {\n  color: var\(--white\);\n}/g, ".footer-logo {\n  color: var(--white);\n  font-weight: 700;\n}");
css = css.replace(/\.footer-links a {\n  color: var\(--white\);/g, ".footer-links a {\n  color: var(--white);\n  font-size: 16px;\n  font-weight: 500;");
css = css.replace(/\.footer-about p {\n  color: #94A3B8;\n  margin-top: 1rem;\n  margin-bottom: 1\.5rem;\n}/g, ".footer-about p {\n  color: #94A3B8;\n  margin-top: 1rem;\n  margin-bottom: 1.5rem;\n  font-size: 17px;\n  line-height: 1.8;\n}");
css = css.replace(/\.footer-bottom {\n  text-align: center;/g, ".footer-bottom {\n  text-align: center;\n  font-size: 15px;");
css = css.replace(/font-size: 0\.9rem;/g, "/* font-size removed */");

// 9. Media Queries
const m1024 = css.indexOf('@media (max-width: 1024px) {');
if (m1024 !== -1) {
  css = css.replace(/h1 { font-size: 2\.5rem; }/g, "h1 { font-size: 48px; }\n  h2 { font-size: 40px; }\n  h3 { font-size: 26px; }\n  #contact h2 { font-size: 40px; } /* Wait, maybe no specific rule needed if handled by h2 */\n  body { font-size: 17px; }");
}

const m768 = css.indexOf('@media (max-width: 768px) {');
if (m768 !== -1) {
  css = css.replace(/@media \(max-width: 768px\) {/g, "@media (max-width: 768px) {\n  h1 { font-size: 38px; }\n  h2 { font-size: 32px; }\n  h3 { font-size: 22px; }\n  body { font-size: 16px; }\n  #contact h2 { font-size: 32px; }");
}

// Ensure Laptop media query for H1=58px
const laptopQuery = `
@media (max-width: 1200px) and (min-width: 1025px) {
  h1 {
    font-size: 58px;
  }
}
`;
css = css + laptopQuery;


fs.writeFileSync('style.css', css);
console.log('Typography updated');
