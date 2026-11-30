// Tells Bing and other IndexNow search engines which pages to look at. Google does not use IndexNow.
// Run after a deploy: `npm run indexnow`. Add `-- --dry-run` to list the pages without sending.
const HOST = 'www.softdevin.com';
// Not a secret: the same value is published at /<key>.txt to prove the site is ours.
const KEY = 'b62a98c4cdc45f01de252f747510f4dd';
const keyLocation = `https://${HOST}/${KEY}.txt`;

const getText = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`${url} returned ${response.status}`);
    }
    return response.text();
};

const sitemap = await getText(`https://${HOST}/sitemap.xml`);
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

if (process.argv.includes('--dry-run')) {
    console.log(urlList.join('\n'));
    console.log(`${urlList.length} pages would be sent.`);
} else {
    if ((await getText(keyLocation)).trim() !== KEY) {
        throw new Error(`${keyLocation} does not contain the key. Deploy first.`);
    }
    const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
    });
    console.log(`IndexNow replied ${response.status} for ${urlList.length} pages.`);
    process.exitCode = response.ok ? 0 : 1;
}
