import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');

// Add a 576px breakpoint at the very end of the file
const mobileCSS = `
@media (max-width: 576px) {
  .container {
    padding: 0 16px;
  }
  h1 { font-size: 32px !important; }
  h2 { font-size: 28px !important; }
  h3 { font-size: 22px !important; }
  
  .hero {
    padding-top: 100px;
    padding-bottom: 40px;
    min-height: auto;
  }
  .hero-content p {
    font-size: 1rem;
    margin-bottom: 32px;
  }
  .hero-cta {
    margin-top: 24px;
    gap: 16px;
  }
  
  .gallery-grid { grid-template-columns: 1fr; }
  .contact-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; }
  
  section {
    padding-top: 60px;
    padding-bottom: 60px;
  }
}
`;

css += '\n' + mobileCSS;

fs.writeFileSync('style.css', css);
