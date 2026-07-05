import fs from 'fs';

let css = `
:root {
  --primary: #1ABC9C;
  --primary-dark: #16A085;
  --secondary: #FF6B35;
  --dark: #0F172A;
  --text-main: #1E293B;
  --text-muted: #64748B;
  --light: #F8FAFC;
  --white: #FFFFFF;
  --border: #E5E7EB;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  --shadow-hover: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --radius: 20px;
  --radius-img: 16px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Poppins', sans-serif;
  background-color: var(--light);
  color: var(--text-main);
  line-height: 1.7;
  overflow-x: hidden;
}

a {
  text-decoration: none;
  color: inherit;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Container */
.container {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 80px;
}

/* Typography */
h1, h2, h3, h4 {
  line-height: 1.2;
  font-weight: 700;
  color: var(--dark);
}

h1 { font-size: clamp(2.5rem, 5vw, 4rem); }
h2 { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 24px; }
h3 { font-size: 1.5rem; margin-bottom: 18px; }

p {
  color: var(--text-muted);
}

.section-subtitle {
  color: var(--primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.9rem;
  margin-bottom: 16px;
  display: block;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-header p {
  margin-top: 32px;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 56px;
  padding: 0 36px;
  border-radius: 50px;
  font-weight: 600;
  transition: var(--transition);
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: var(--white);
  box-shadow: 0 4px 15px rgba(26, 188, 156, 0.2);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(26, 188, 156, 0.3);
}

.btn-secondary, .btn-outline {
  background: var(--white);
  color: var(--primary);
  border: 2px solid var(--primary);
}

.btn-secondary:hover, .btn-outline:hover {
  background: var(--light);
  transform: translateY(-2px);
}

/* Navbar */
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: var(--transition);
  padding: 1.5rem 0;
}

.header.scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 1rem 0;
  box-shadow: var(--shadow);
  border-bottom: 1px solid var(--border);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--dark);
}

.logo span {
  color: var(--primary);
}

.nav-menu {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  font-weight: 500;
  color: var(--text-main);
  transition: var(--transition);
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background-color: var(--primary);
  transition: var(--transition);
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link:hover {
  color: var(--primary);
}

.hamburger {
  display: none;
  cursor: pointer;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--dark);
}

/* Layout Grids */
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }

/* Sections */
section {
  padding-top: 120px;
  padding-bottom: 120px;
}

section:nth-of-type(odd) {
  background-color: var(--light);
}

section:nth-of-type(even) {
  background-color: var(--white);
}

/* Hero Section */
.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  position: relative;
  background: linear-gradient(135deg, var(--light) 0%, rgba(26, 188, 156, 0.05) 100%) !important;
  padding-top: 140px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.hero-content p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.hero-cta {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 48px;
}

.hero-image-wrapper {
  position: relative;
}

.hero-image {
  border-radius: var(--radius-img);
  box-shadow: var(--shadow);
  aspect-ratio: 4/3;
  object-fit: cover;
}

.hero-card {
  position: absolute;
  bottom: -20px;
  left: -20px;
  background: var(--white);
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: float 3s ease-in-out infinite;
}

.hero-card-icon {
  width: 50px;
  height: 50px;
  background: var(--primary);
  color: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.hero-card-text h4 {
  font-size: 1.5rem;
  margin: 0;
  color: var(--secondary);
}

.hero-card-text p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--dark);
  font-weight: 500;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

/* About */
.about-cards {
  gap: 40px;
}

.about-card {
  background: var(--white);
  padding: 40px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  text-align: center;
  transition: var(--transition);
  border: 1px solid var(--border);
}

.about-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.about-card i {
  font-size: 3rem;
  color: var(--primary);
  margin-bottom: 1.5rem;
}

.about-card p {
  margin-bottom: 24px;
}

/* Certifications */
.cert-section .grid-3 {
  gap: 32px;
}

.cert-card {
  background: var(--white);
  padding: 32px;
  border-radius: var(--radius);
  text-align: center;
  font-weight: 600;
  color: var(--dark);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
}

.cert-card i {
  font-size: 2.5rem;
  color: var(--primary);
}

.cert-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

/* Projects */
#projects .grid-3 {
  gap: 36px;
}

.project-card {
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  padding: 32px;
  border: 1px solid var(--border);
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.project-img-wrapper {
  overflow: hidden;
  aspect-ratio: 4/3;
  margin-bottom: 24px;
  border-radius: var(--radius-img);
  box-shadow: var(--shadow);
}

.project-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover img {
  transform: scale(1.05);
}

.project-title {
  font-size: 1.25rem;
  margin-bottom: 18px;
  color: var(--dark);
}

.project-desc {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 24px;
}

/* Impact */
.impact {
  /* No special background, let nth-of-type handle it */
}

.impact .section-header {
  margin-bottom: 60px;
}

.impact .grid-4 {
  gap: 30px;
}

.impact-card {
  padding: 32px;
  background: var(--white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
  text-align: center;
  transition: var(--transition);
}

.impact-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.impact-card i {
  font-size: 3rem;
  color: var(--primary);
  margin-bottom: 1rem;
}

.counter-number {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--secondary);
}

.impact-card p {
  color: var(--dark);
  font-weight: 600;
  margin-bottom: 0;
}

/* Gallery */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.gallery-item {
  border-radius: var(--radius-img);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  aspect-ratio: 1/1;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.gallery-item:hover img {
  transform: scale(1.05);
}

/* Volunteer */
.volunteer {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark)) !important;
  color: var(--white);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.volunteer h2, .volunteer .section-subtitle {
  color: var(--white);
}

.volunteer p {
  max-width: 600px;
  margin: 0 auto 2rem;
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
}

.volunteer .btn {
  margin-top: 40px;
}

.volunteer .btn-secondary {
  background: var(--white);
  color: var(--primary);
  border: none;
}
.volunteer .btn-secondary:hover {
  background: var(--light);
}

.volunteer .btn-outline {
  background: transparent;
  color: var(--white);
  border: 2px solid var(--white);
}
.volunteer .btn-outline:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* Contact */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
}

.contact-info-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 36px;
}

.contact-icon {
  width: 50px;
  height: 50px;
  background: rgba(26, 188, 156, 0.1);
  color: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.contact-info-item h4 {
  color: var(--dark);
}

.contact-info-item p {
  color: var(--text-muted);
}

.donation-card {
  background: var(--white);
  padding: 32px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
  text-align: center;
}

.donation-card h3 {
  margin-bottom: 18px;
}

.donation-card p {
  color: var(--text-muted);
  margin-bottom: 24px;
}

/* Footer */
.footer {
  background: var(--dark);
  color: var(--light);
  padding: 80px 0 60px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 100px;
}

.footer-about p {
  color: #94A3B8;
  margin-top: 1rem;
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.social-link:hover {
  background: var(--primary);
  transform: translateY(-3px);
}

.footer-links h4 {
  color: var(--white);
  margin-bottom: 1.5rem;
}

.footer-links ul {
  list-style: none;
}

.footer-links li {
  margin-bottom: 0.8rem;
}

.footer-links a {
  color: #94A3B8;
  transition: var(--transition);
}

.footer-links a:hover {
  color: var(--primary);
}

.footer-bottom {
  text-align: center;
  margin-top: 60px;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #94A3B8;
  font-size: 0.9rem;
}

.footer-bottom a {
  color: var(--primary);
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease-out;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .container {
    padding: 0 48px;
  }
  section {
    padding-top: 90px;
    padding-bottom: 90px;
  }
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
  .grid-2, .grid-3 { gap: 28px; }
  .hero-grid { gap: 2rem; }
  h1 { font-size: 2.5rem; }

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
    content: "\f00d"; /* FontAwesome times icon */
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 24px;
  }
  section {
    padding-top: 70px;
    padding-bottom: 70px;
  }
  .grid-2, .grid-3, .grid-4 { gap: 24px; }
  
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-cta {
    justify-content: center;
  }
  
  .hero-card {
    display: none;
  }

  .grid-2, .grid-3 {
    grid-template-columns: 1fr;
  }
  
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
`;

fs.writeFileSync('style.css', css);

let html = fs.readFileSync('index.html', 'utf-8');

// Replace inline colors in impact section
html = html.replace(/<div class="section-header" style="color: white;">/g, '<div class="section-header">');
html = html.replace(/<span class="section-subtitle" style="color: var\(--secondary\);">/g, '<span class="section-subtitle">');
html = html.replace(/<h2 style="color: white;">/g, '<h2>');

// Replace Donate buttons
html = html.replace(/<a href="https:\/\/rzp.io\/l\/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Donate Now<\/a>/g, '<a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Donate Now</a>');

fs.writeFileSync('index.html', html);
console.log('Fixed styles and colors');
