import fs from 'fs';
let css = fs.readFileSync('style.css', 'utf-8');

const mobileNavBtnCSS = `
  .nav-menu .btn {
    margin-left: 0;
    margin-top: 2rem;
    width: 90%;
    max-width: 300px;
    height: 56px;
    justify-content: center;
  }
`;

css = css.replace(/@media \(max-width: 768px\) \{\n[\s\S]*?\.nav-menu \{/g, (match) => {
  return match.replace(/\.nav-menu \{/, mobileNavBtnCSS + '\n  .nav-menu {');
});

fs.writeFileSync('style.css', css);
