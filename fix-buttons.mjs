import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

// Hero Section
html = html.replace(
    `<div class="hero-cta">
                    <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Donate Now</a>
                    <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Join Us</a>
                </div>`,
    `<div class="hero-cta">
                    <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-heart"></i> Donate</a>
                    <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><i class="fas fa-hands-helping"></i> Become Volunteer</a>
                </div>`
);

// Projects Section
if (!html.includes('Learn More')) {
    html = html.replace(
        `</div>
    </section>

    <!-- Social Impact -->`,
        `</div>
        <div style="text-align: center; margin-top: 40px;">
            <a href="https://inamigosfoundation.org.in/causes" class="btn btn-outline"><i class="fas fa-arrow-right"></i> Learn More</a>
        </div>
    </section>

    <!-- Social Impact -->`
    );
}

// Volunteer Section
html = html.replace(
    `<a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                Register as Volunteer <i class="fas fa-arrow-right"></i>
            </a>
            &nbsp;
            <a href="https://inamigosfoundation.org.in/became-volunteer" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                Explore Join Us Portal
            </a>`,
    `<a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-hands-helping"></i> Register Now</a>`
);

// Contact Section
html = html.replace(
    `<div class="contact-info-item">
                    <div class="contact-icon"><i class="fas fa-phone"></i></div>
                    <div>
                        <h4 >Phone</h4>
                        <p >+91 6267309902</p>
                    </div>
                </div>`,
    `<div class="contact-info-item">
                    <div class="contact-icon"><i class="fas fa-phone"></i></div>
                    <div>
                        <h4 >Phone</h4>
                        <p >+91 6267309902</p>
                    </div>
                </div>
                <div style="margin-top: 40px;">
                    <a href="mailto:inamigosfoundation@gmail.com" class="btn btn-outline"><i class="fas fa-envelope"></i> Send Email</a>
                </div>`
);

// Footer
html = html.replace(
    `<p>Empowering communities and creating sustainable change for a brighter tomorrow.</p>
                    <div class="social-links">`,
    `<p>Empowering communities and creating sustainable change for a brighter tomorrow.</p>
                    <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="margin-bottom: 24px;"><i class="fas fa-heart"></i> Donate Now</a>
                    <div class="social-links">`
);

fs.writeFileSync('index.html', html);
console.log('HTML buttons updated');
