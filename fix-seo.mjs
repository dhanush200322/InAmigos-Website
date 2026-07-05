import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

const headEnd = html.indexOf('<!-- Google Fonts -->');

const seoMeta = `    <meta name="keywords" content="NGO, InAmigos Foundation, Education, Environment, Animal Welfare, Women Empowerment, Volunteer, Donation, Social Impact, Non-profit, Chhattisgarh">
    <meta name="author" content="InAmigos Foundation">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#128c74">
    
    <link rel="canonical" href="https://inamigosfoundation.org.in/">
    
    <!-- Open Graph -->
    <meta property="og:title" content="InAmigos Foundation | Empowering Society & Communities">
    <meta property="og:description" content="InAmigos Foundation is an NGO committed to creating a positive social impact through education, environmental conservation, and volunteer programs. Donate or join us today.">
    <meta property="og:image" content="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg">
    <meta property="og:url" content="https://inamigosfoundation.org.in/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="InAmigos Foundation">

    <!-- Twitter Meta -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="InAmigos Foundation | Empowering Society & Communities">
    <meta name="twitter:description" content="InAmigos Foundation is an NGO committed to creating a positive social impact through education, environmental conservation, and volunteer programs. Donate or join us today.">
    <meta name="twitter:image" content="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg">

    <!-- Favicon -->
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="192x192" href="android-chrome-192x192.png">

    <!-- Preload Hero Image -->
    <link rel="preload" href="https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg" as="image">

    <!-- JSON-LD Schema -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "NonProfitOrganization",
      "name": "InAmigos Foundation",
      "url": "https://inamigosfoundation.org.in/",
      "logo": "https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg",
      "email": "inamigosfoundation@gmail.com",
      "telephone": "+91-6267309902",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ward No.5, Gram Post Sipat Ujwal Nagar",
        "addressLocality": "Bilaspur",
        "addressRegion": "Chhattisgarh",
        "postalCode": "495555",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.facebook.com/inamigos.inamigos",
        "https://www.instagram.com/inamigos/"
      ],
      "potentialAction": {
        "@type": "DonateAction",
        "target": "https://rzp.io/l/kWQ87HP"
      }
    }
    </script>
    
`;

const ogTitle = `<title>InAmigos Foundation | Empowering Society & Communities</title>
    <meta name="description" content="InAmigos Foundation is an NGO committed to creating a positive social impact through education, environmental conservation, and volunteer programs. Donate or join us today.">`;

html = html.replace(/<title>.*?<\/title>\s*<meta name="description" content=".*?">/s, ogTitle);
html = html.replace('<!-- Google Fonts -->', seoMeta + '<!-- Google Fonts -->');

// Also update image loading="lazy" and decoding="async" for all images except the eager hero
html = html.replace(/<img(.*?)>/g, (match, p1) => {
    if (p1.includes('loading="eager"')) {
        return `<img${p1} decoding="sync">`;
    }
    let newStr = p1;
    if (!p1.includes('loading="lazy"')) {
        newStr += ' loading="lazy"';
    }
    if (!p1.includes('decoding="async"')) {
        newStr += ' decoding="async"';
    }
    return `<img${newStr}>`;
});

fs.writeFileSync('index.html', html);
console.log('SEO updated in index.html');
