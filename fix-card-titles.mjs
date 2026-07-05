import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css += `
/* Card Titles */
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
`;

fs.writeFileSync('style.css', css);
console.log('Fixed card titles');
