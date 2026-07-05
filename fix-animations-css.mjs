import fs from 'fs';

let css = fs.readFileSync('style.css', 'utf-8');

// Smooth scroll
if (!css.includes('scroll-behavior: smooth;')) {
    css = css.replace(/html {\n/g, "html {\n  scroll-behavior: smooth;\n");
}

// Add Animation CSS at the end
css += `
/* ==========================================================================
   Micro-interactions & Animations
   ========================================================================== */

/* Scroll Progress Bar */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 0%;
  height: 3px;
  background: var(--primary);
  z-index: 9999;
  transition: width 0.1s ease-out;
}

/* Back to Top */
#back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: var(--primary);
  color: var(--white);
  border: none;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  box-shadow: var(--shadow);
  opacity: 0;
  visibility: hidden;
  transform: translateY(20px);
  transition: all 300ms ease;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

#back-to-top.visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

#back-to-top:hover {
  background: var(--dark);
  transform: translateY(-5px);
}

/* Page Load & Section Reveal */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 700ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger for Hero Cards & Content */
.hero-content {
  animation: heroFadeUp 700ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}

.hero-image-wrapper {
  animation: heroFadeUp 700ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  animation-delay: 100ms;
  opacity: 0;
}

@keyframes heroFadeUp {
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* Project Cards */
.project-card {
  transition: all 400ms ease;
}
.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px -5px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(26, 188, 156, 0.2);
}

/* Gallery Hover */
.gallery-item {
  position: relative;
}

.gallery-item::after {
  content: attr(data-caption);
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 400ms ease;
  font-weight: 600;
  font-size: 1.1rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: var(--radius-img);
}

.gallery-item:hover::after {
  opacity: 1;
}

.gallery-item:hover {
  box-shadow: 0 15px 30px rgba(0,0,0,0.15);
  border-radius: var(--radius-img);
}

/* Images Lazy Fade */
img {
  opacity: 0;
  transition: opacity 700ms ease;
}
img.loaded {
  opacity: 1;
}

/* Footer Social */
.social-link {
  transition: all 300ms ease;
}

.social-link:hover {
  transform: scale(1.15) rotate(8deg);
  background: var(--primary);
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`;

fs.writeFileSync('style.css', css);
console.log('CSS updated for animations');
