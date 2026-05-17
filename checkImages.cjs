const fs = require('fs');
const https = require('https');

// We will extract all unsplash URLs from menu.js using a regex
const code = fs.readFileSync('src/data/menu.js', 'utf8');
const urls = [...code.matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+\?auto=format&fit=crop&q=80&w=800/g)].map(m => m[0]);
const uniqueUrls = [...new Set(urls)];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => {
      resolve({ url, status: 'Error' });
    });
  });
}

async function main() {
  console.log(`Checking ${uniqueUrls.length} unique URLs...`);
  const results = await Promise.all(uniqueUrls.map(checkUrl));
  const broken = results.filter(r => r.status !== 200);
  console.log('BROKEN URLS:', JSON.stringify(broken, null, 2));
}

main();
