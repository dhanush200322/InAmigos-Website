const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf-8');

// We want to move the .nav-menu and .hamburger rules from the 768px breakpoint to the 1024px breakpoint
const navRulesRegex = /(\.nav-menu\s*{[^}]+}\s*\.nav-menu\.active\s*{[^}]+}\s*\.hamburger\s*{[^}]+}\s*\.hamburger\.active i::before\s*{[^}]+})/;

const match = css.match(navRulesRegex);
if (match) {
    const navRules = match[1];
    
    // Remove it from where it is
    css = css.replace(navRules, '');
    
    // Insert it into the 1024px media query
    const m1024Regex = /(@media \(max-width: 1024px\) {)([\s\S]*?)(^})/m;
    css = css.replace(m1024Regex, `$1\n  ${navRules}\n$2$3`);
    
    fs.writeFileSync('style.css', css);
    console.log('Fixed tablet nav');
} else {
    console.log('Rules not found');
}
