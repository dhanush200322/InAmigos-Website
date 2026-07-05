import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

css = css.replace(/\.nav-menu \{\n  display: flex;\n  gap: 2rem;\n  align-items: center;\n\}/g, `.nav-menu {
  display: flex;
  gap: 2.5rem;
  align-items: center;
}
.nav-menu .btn {
  margin-left: 1rem;
}`);

fs.writeFileSync('style.css', css);
