import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

if (!html.includes('fa-image')) {
    html = html.replace(
        `</div>
    </section>

    <!-- Volunteer -->`,
        `</div>
        <div style="text-align: center; margin-top: 40px;">
            <a href="https://inamigosfoundation.org.in/gallery" class="btn btn-outline"><i class="fas fa-image"></i> View Full Gallery</a>
        </div>
    </section>

    <!-- Volunteer -->`
    );
}

fs.writeFileSync('index.html', html);
console.log('Added gallery button');
