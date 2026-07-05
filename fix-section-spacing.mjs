import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/padding-top: 90px;\n    padding-bottom: 90px;/g, 'padding-top: 100px;\n    padding-bottom: 100px;');
css = css.replace(/padding-top: 70px;\n    padding-bottom: 70px;/g, 'padding-top: 80px;\n    padding-bottom: 80px;');

// Header: Hero section should begin at least 80px below the header.
// "Navigation items should have equal spacing."
// "Donate button should have more surrounding whitespace."
// Let's check header and hero css
fs.writeFileSync('style.css', css);
