import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf-8');

const headEnhancements = `
    <!-- Performance & Security Meta -->
    <meta http-equiv="Content-Security-Policy" content="default-src 'self' https: 'unsafe-inline' 'unsafe-eval'; img-src 'self' data: https:;">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    <link rel="dns-prefetch" href="https://fonts.gstatic.com">
    <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com">
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
`;

if (!html.includes('<meta name="referrer"')) {
    html = html.replace('<!-- Google Fonts -->', headEnhancements + '    <!-- Google Fonts -->');
    fs.writeFileSync('index.html', html);
    console.log('Head updated with performance/security tags.');
}
