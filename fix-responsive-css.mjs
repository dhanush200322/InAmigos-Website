import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// 1. Spacing Desktop: 120px
css = css.replace(/section {\n  padding: 100px 0;\n}/g, 'section {\n  padding: 120px 0;\n}');
if (!css.includes('padding: 120px 0;')) {
    css = css.replace(/section {\n  padding: 80px 0;\n}/g, 'section {\n  padding: 120px 0;\n}');
}

// Ensure section padding exists for desktop
if (!css.includes('padding: 120px 0;') && !css.includes('padding: 100px 0;')) {
    css = css.replace(/\.container {\n/g, 'section {\n  padding: 120px 0;\n}\n\n.container {\n');
}

// 2. Add Body Scroll Lock class for mobile menu
if (!css.includes('.no-scroll')) {
    css += `
/* Prevent body scroll when menu is open */
body.no-scroll {
  overflow: hidden;
}
`;
}

// 3. Update Media Queries
// Replace the entire @media block starting at max-width: 1024px
const mq1024Start = css.indexOf('@media (max-width: 1024px) {');

if (mq1024Start !== -1) {
    // we'll just rewrite the media queries
    // First, let's extract everything before mq1024Start
    let baseCss = css.substring(0, mq1024Start);
    
    // Check if there are things after the media queries, like footer-logo
    const footerLogoMatch = css.match(/\.footer-logo {[\s\S]*?}/);
    const footerLogoSpanMatch = css.match(/\.footer-logo span {[\s\S]*?}/);
    const minMq1025Match = css.match(/@media \(max-width: 1200px\) and \(min-width: 1025px\) {[\s\S]*?}/);
    const cardTitlesMatch = css.match(/\/\* Card Titles \*\/[\s\S]*?\.project-tagline {[\s\S]*?}/);
    
    const animationsMatch = css.match(/\/\* ==========================================================================\n   Micro-interactions & Animations[\s\S]*$/);

    let newMq = `
/* ==========================================================================
   Responsive Design
   ========================================================================== */

@media (max-width: 1200px) and (min-width: 1025px) {
  h1 { font-size: 58px; }
}

@media (max-width: 1024px) {
  .container {
    padding: 0 48px;
  }
  section {
    padding-top: 90px;
    padding-bottom: 90px;
  }
  
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
  .grid-3 { grid-template-columns: repeat(2, 1fr); }
  .grid-2 { gap: 28px; }
  
  .hero-grid { gap: 2rem; }
  h1 { font-size: 48px; }
  h2 { font-size: 40px; }
  h3 { font-size: 26px; }
  #contact h2 { font-size: 40px; }
  body { font-size: 17px; }

  /* Navbar Responsive */
  .nav-menu {
    position: fixed;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100vh;
    background: var(--white);
    flex-direction: column;
    justify-content: center;
    transition: var(--transition);
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .hamburger {
    display: block;
    z-index: 1001;
  }

  .hamburger.active i::before {
    content: "\\f00d"; /* FontAwesome times icon */
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 60px;
  }
}

@media (max-width: 768px) {
  h1 { font-size: 38px; }
  h2 { font-size: 32px; }
  h3 { font-size: 22px; }
  body { font-size: 16px; }
  #contact h2 { font-size: 32px; }
  
  .container {
    padding: 0 24px;
  }
  section {
    padding-top: 70px;
    padding-bottom: 70px;
  }
  
  .grid-2, .grid-3, .grid-4 { gap: 24px; grid-template-columns: 1fr; }
  
  /* Hero Mobile */
  .hero {
    min-height: 80vh;
    display: flex;
    align-items: center;
  }
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .hero-cta {
    justify-content: center;
    flex-direction: column;
    width: 100%;
  }
  .hero-card {
    display: none;
  }

  /* Buttons Full Width */
  .btn {
    width: 100%;
    height: 56px;
  }
  
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }
  
  .social-links {
    justify-content: center;
  }
}

/* Base Card Titles */
.about-card h3, .donation-card h3, .project-title {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.3;
}

.project-tagline {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.footer-logo {
  color: var(--white);
  font-weight: 700;
}
.footer-logo span {
  color: var(--secondary);
}

`;

    let finalCss = baseCss + newMq;
    if (animationsMatch) {
        finalCss += animationsMatch[0];
    }
    
    // Add touch target size for buttons / links if not 44px
    finalCss += `
/* Accessibility Touch Targets */
.social-link, .hamburger {
  min-width: 44px;
  min-height: 44px;
}
`;

    // About specific grid update (already handled in .grid-3 -> 1fr on mobile)

    fs.writeFileSync('style.css', finalCss);
    console.log('CSS responsive media queries updated');
} else {
    console.log('Could not find max-width 1024px');
}
