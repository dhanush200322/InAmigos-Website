import fs from 'fs';

let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>InAmigos Foundation | Empowering Society</title>
    <meta name="description" content="At InAmigos Foundation, we believe in the power of collective action to solve some of society's most pressing challenges.">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Navigation -->
    <header class="header">
        <div class="container nav-container">
            <a href="https://inamigosfoundation.org.in/" class="logo">
                InAmigos<span>Foundation</span>
            </a>
            
            <nav class="nav-menu">
                <a href="https://inamigosfoundation.org.in/" class="nav-link">Home</a>
                <a href="https://inamigosfoundation.org.in/page/About-Us" class="nav-link">About</a>
                <a href="https://inamigosfoundation.org.in/causes" class="nav-link">Projects</a>
                <a href="#impact" class="nav-link">Impact</a>
                <a href="https://inamigosfoundation.org.in/gallery" class="nav-link">Gallery</a>
                <a href="https://inamigosfoundation.org.in/volunteers" class="nav-link">Volunteer</a>
                <a href="https://inamigosfoundation.org.in/contact" class="nav-link">Contact</a>
                <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Donate Now</a>
            </nav>
            <button class="hamburger" aria-label="Toggle Navigation">
                <i class="fas fa-bars"></i>
            </button>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="container hero-grid">
            <div class="hero-content reveal">
                <span class="section-subtitle">Welcome to InAmigos</span>
                <h1>Bridge the Gaps,<br>Empower Society.</h1>
                <p>At InAmigos Foundation, we believe in the power of collective action to solve some of society's most pressing challenges. By bringing together dedicated professionals, passionate volunteers, and corporate partners, we work tirelessly to address systemic deficits across India.</p>
                <div class="hero-cta">
                    <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Donate Now</a>
                    <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Join Us</a>
                </div>
            </div>
            <div class="hero-image-wrapper reveal">
                <img src="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg" alt="InAmigos Volunteer Work" class="hero-image" loading="eager">
                <div class="hero-card">
                    <div class="hero-card-icon"><i class="fas fa-users"></i></div>
                    <div class="hero-card-text">
                        <h4>5000+</h4>
                        <p>Lives Impacted</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="container reveal">
        <div class="section-header">
            <span class="section-subtitle">Our Mission</span>
            <h2>Catalyzing Positive Change</h2>
            <p>Our goal is to build an inclusive society where resources are accessible, education is prioritized, and every individual has the opportunity to thrive.</p>
        </div>
        <div class="grid-3 about-cards">
            <div class="about-card">
                <i class="fas fa-book-open"></i>
                <h3 class="card-title">Education Support</h3>
                <p>Empowering underprivileged children through quality education, ensuring they have the tools for a brighter future.</p>
            </div>
            <div class="about-card">
                <i class="fas fa-medkit"></i>
                <h3 class="card-title">Healthcare Initiatives</h3>
                <p>Organizing health camps and providing medical assistance to marginalized communities who lack basic healthcare.</p>
            </div>
            <div class="about-card">
                <i class="fas fa-leaf"></i>
                <h3 class="card-title">Environmental Action</h3>
                <p>Driving sustainability through tree plantation drives and community awareness programs for a greener earth.</p>
            </div>
        </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="container reveal">
        <div class="section-header">
            <span class="section-subtitle">Our Work</span>
            <h2>Active Initiatives</h2>
            <p>We operate multiple structured programs to ensure sustainable development across various sectors.</p>
        </div>
        <div class="grid-3">
            <!-- Project Shiksha -->
            <div class="project-card">
                <div class="project-img-wrapper">
                    <img src="https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg" alt="Project Shiksha" loading="lazy">
                </div>
                <div class="project-content">
                    <h3 class="project-title">Project Shiksha</h3>
                    <p class="project-desc">Provides essential educational materials and mentoring to students in rural areas.</p>
                </div>
            </div>
            
            <!-- Project Prakriti -->
            <div class="project-card">
                <div class="project-img-wrapper">
                    <img src="https://inamigosfoundation.org.in/public/storage/gallery/1738238698.jpg" alt="Project Prakriti" loading="lazy">
                </div>
                <div class="project-content">
                    <h3 class="project-title">Project Prakriti</h3>
                    <p class="project-desc">Leads environmental conservation efforts, local plantation campaigns, and sustainability drives.</p>
                </div>
            </div>
            
            <!-- Project Vikas -->
            <div class="project-card">
                <div class="project-img-wrapper">
                    <img src="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg" alt="Project Vikas" loading="lazy">
                </div>
                <div class="project-content">
                    <h3 class="project-title">Project Vikas</h3>
                    <p class="project-desc">Enhances career prospects of local youth, increasing employability through structured training workshops.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Social Impact -->
    <section id="impact" class="impact reveal">
        <div class="container">
            <div class="section-header">
                <span class="section-subtitle">Our Reach</span>
                <h2>Measurable Social Impact</h2>
            </div>
            <div class="grid-4">
                <div class="impact-card">
                    <i class="fas fa-heart"></i>
                    <div class="counter-number" data-target="5000">0+</div>
                    <p>Beneficiaries</p>
                </div>
                <div class="impact-card">
                    <i class="fas fa-map-marker-alt"></i>
                    <div class="counter-number" data-target="3">0+</div>
                    <p>States Reached</p>
                </div>
                <div class="impact-card">
                    <i class="fas fa-hands-helping"></i>
                    <div class="counter-number" data-target="200">0+</div>
                    <p>Active Volunteers</p>
                </div>
                <div class="impact-card">
                    <i class="fas fa-project-diagram"></i>
                    <div class="counter-number" data-target="6">0+</div>
                    <p>Direct Impact Projects</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Gallery -->
    <section class="container reveal">
        <div class="section-header">
            <span class="section-subtitle">Moments</span>
            <h2>Our Gallery</h2>
        </div>
        <div class="gallery-grid">
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg" alt="Gallery 1" loading="lazy"></div>
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1743051466.jpg" alt="Gallery 2" loading="lazy"></div>
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1743051449.jpg" alt="Gallery 3" loading="lazy"></div>
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1743051438.jpg" alt="Gallery 4" loading="lazy"></div>
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1738238698.jpg" alt="Gallery 5" loading="lazy"></div>
            <div class="gallery-item"><img src="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg" alt="Gallery 6" loading="lazy"></div>
        </div>
    </section>

    <!-- Volunteer -->
    <section class="volunteer reveal">
        <div class="container">
            <span class="section-subtitle">Join The Movement</span>
            <h2>Be the Change You Wish to See</h2>
            <p>Your time and effort can transform lives. Join our community of dedicated volunteers and contribute to a better, more sustainable society.</p>
            <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                Register as Volunteer <i class="fas fa-arrow-right"></i>
            </a>
            &nbsp;
            <a href="https://inamigosfoundation.org.in/became-volunteer" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                Explore Join Us Portal
            </a>
        </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="container reveal">
        <div class="contact-grid">
            <div>
                <span class="section-subtitle">Get In Touch</span>
                <h2>Contact Us</h2>
                <p >Reach out to us for collaborations, inquiries, or support. We'd love to hear from you.</p>
                
                <div class="contact-info-item">
                    <div class="contact-icon"><i class="fas fa-map-marker-alt"></i></div>
                    <div>
                        <h4 >Address</h4>
                        <p >Ward No.5, Gram Post<br>Sipat Ujwal Nagar<br>Bilaspur, Chhattisgarh 495555</p>
                    </div>
                </div>
                
                <div class="contact-info-item">
                    <div class="contact-icon"><i class="fas fa-envelope"></i></div>
                    <div>
                        <h4 >Email</h4>
                        <p >inamigosfoundation@gmail.com<br>support@inamigosfoundation.org.in</p>
                    </div>
                </div>
                
                <div class="contact-info-item">
                    <div class="contact-icon"><i class="fas fa-phone"></i></div>
                    <div>
                        <h4 >Phone</h4>
                        <p >+91 6267309902</p>
                    </div>
                </div>
            </div>
            
            <div class="donation-card">
                <h3>Support Our Cause</h3>
                <p>Every contribution helps us reach more individuals in need. Make a direct impact today.</p>
                <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width: 100%;">
                    Donate Securely <i class="fas fa-heart"></i>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-about">
                    <a href="https://inamigosfoundation.org.in/" class="logo footer-logo">
                        InAmigos<span style="color: var(--secondary);">Foundation</span>
                    </a>
                    <p>Empowering communities and creating sustainable change for a brighter tomorrow.</p>
                    <div class="social-links">
                        <a href="https://www.facebook.com/inamigos.inamigos" target="_blank" rel="noopener noreferrer" class="social-link"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://www.instagram.com/inamigos/" target="_blank" rel="noopener noreferrer" class="social-link"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
                
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="https://inamigosfoundation.org.in/page/About-Us">About Us</a></li>
                        <li><a href="https://inamigosfoundation.org.in/causes">Projects</a></li>
                        <li><a href="https://inamigosfoundation.org.in/gallery">Gallery</a></li>
                        <li><a href="https://inamigosfoundation.org.in/volunteers">Volunteers</a></li>
                    </ul>
                </div>
                
                <div class="footer-links">
                    <h4>Resources</h4>
                    <ul>
                        <li><a href="https://inamigosfoundation.org.in/events">Events</a></li>
                        <li><a href="https://inamigosfoundation.org.in/blog">Blog</a></li>
                        <li><a href="https://inamigosfoundation.org.in/contact">Contact Us</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2026 InAmigos Foundation. All rights reserved. | Developed with passion by <a href="https://vishoinfotech.com/" target="_blank" rel="noopener noreferrer">Visho Infotech</a></p>
            </div>
        </div>
    </footer>

    <script type="module" src="script.js"></script>
</body>
</html>`;

fs.writeFileSync('index.html', html);
console.log('Restored index.html');
