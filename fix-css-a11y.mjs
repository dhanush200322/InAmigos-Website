import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Add Skip Link and Focus Visible CSS
if (!css.includes('.skip-link')) {
    css += `
/* ==========================================================================
   Accessibility
   ========================================================================== */

.skip-link {
  position: absolute;
  top: -100px;
  left: 0;
  background: var(--dark);
  color: var(--white);
  padding: 12px 24px;
  z-index: 10000;
  transition: top 0.3s ease;
  font-weight: 600;
  text-decoration: none;
}

.skip-link:focus {
  top: 0;
}

/* Enhanced Focus States */
a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--dark);
  outline-offset: 3px;
  border-radius: 2px;
}

.btn:focus-visible {
  outline: 3px solid var(--dark);
  outline-offset: 3px;
}
`;
    fs.writeFileSync('style.css', css);
}

console.log('CSS accessibility fixed');
