import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

const buttonsStart = css.indexOf('/* Buttons */');
const navbarStart = css.indexOf('/* Navbar */');

const newButtonsCSS = `/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 56px;
  padding: 0 36px;
  border-radius: 14px;
  font-weight: 600;
  font-size: 17px;
  letter-spacing: 0.2px;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
  position: relative;
  overflow: hidden;
  text-decoration: none;
}

/* Micro Interactions: Ripple Effect */
.btn::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%) scale(0);
  border-radius: 50%;
  opacity: 0;
  transition: transform 0.5s, opacity 0.5s;
}
.btn:active::after {
  transform: translate(-50%, -50%) scale(2);
  opacity: 1;
  transition: 0s;
}

/* Focus and Active States */
.btn:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 2px;
}
.btn:active {
  transform: scale(0.98);
  transition: transform 100ms;
}

/* Primary Button */
.btn-primary {
  background: linear-gradient(135deg, #16C79A, #10B981);
  color: var(--white);
  box-shadow: 0 4px 15px rgba(22, 199, 154, 0.3);
}

.btn-primary:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(22, 199, 154, 0.4);
  color: var(--white);
}

/* Secondary Button */
.btn-secondary {
  background: var(--white);
  color: var(--primary);
  border: 2px solid var(--primary);
}

.btn-secondary::after {
  background: rgba(22, 199, 154, 0.2);
}

.btn-secondary:hover {
  background: var(--primary);
  color: var(--white);
  box-shadow: 0 4px 15px rgba(26, 188, 156, 0.2);
  transform: translateY(-4px);
}

/* Outline Button */
.btn-outline {
  background: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
}

.btn-outline::after {
  background: rgba(22, 199, 154, 0.2);
}

.btn-outline:hover {
  background: var(--primary);
  color: var(--white);
  transform: translateY(-4px);
  box-shadow: 0 4px 15px rgba(26, 188, 156, 0.2);
}

`;

css = css.substring(0, buttonsStart) + newButtonsCSS + css.substring(navbarStart);

// Remove specific volunteer overrides for buttons because we want them global
css = css.replace(/\.volunteer \.btn {\n  margin-top: 40px;\n}\n\n\.volunteer \.btn-secondary {\n  background: var\(--white\);\n  color: var\(--primary\);\n  border: none;\n}\n\.volunteer \.btn-secondary:hover {\n  background: var\(--light\);\n}\n\n\.volunteer \.btn-outline {\n  background: transparent;\n  color: var\(--white\);\n  border: 2px solid var\(--white\);\n}\n\.volunteer \.btn-outline:hover {\n  background: rgba\(255, 255, 255, 0\.1\);\n}/g, "");

// Add .volunteer .btn-primary custom styling if needed? No, prompt says consistency.
// But we should maybe ensure gap between buttons in hero
css = css.replace(/\.hero-cta {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  margin-top: 48px;\n  justify-content: flex-start;\n}/g, ".hero-cta {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  margin-top: 40px;\n  justify-content: flex-start;\n}");

// Media query for buttons
const m768 = css.indexOf('@media (max-width: 768px) {');
if (m768 !== -1) {
  const insertIndex = css.indexOf('}', m768 + 30); // simplistic but let's just append to end of file
  css += `
@media (max-width: 768px) {
  .btn {
    width: 100%;
    height: 54px;
  }
}
`;
}

fs.writeFileSync('style.css', css);
console.log('CSS updated');
