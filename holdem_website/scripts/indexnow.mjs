// Tells Bing and the other IndexNow search engines which pages to crawl
// again. The "indexnow" workflow runs it after every production deploy.
// It sends only the public page addresses from the site's own sitemap.
//
//   node scripts/indexnow.mjs
//
// The key is not a secret: it is the name and the content of a file the
// site serves, which is how a search engine checks that the request comes
// from the site's owner.

const SITE = 'https://holdem.iamzub.in'
const KEY = 'c4f8a7396f73caa02eb457b79a288b6f'
const KEY_URL = `${SITE}/${KEY}.txt`

const keyFile = await fetch(KEY_URL)
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  console.error(
    `The key file is not live at ${KEY_URL} (HTTP ${keyFile.status}). Nothing sent.`,
  )
  process.exit(1)
}

const sitemap = await fetch(`${SITE}/sitemap.xml`)
if (!sitemap.ok) {
  console.error(
    `Could not read the sitemap (HTTP ${sitemap.status}). Nothing sent.`,
  )
  process.exit(1)
}
const urlList = [
  ...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => m[1])
if (urlList.length === 0) {
  console.error('The sitemap lists no pages. Nothing sent.')
  process.exit(1)
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: KEY_URL,
    urlList,
  }),
})
// 200: accepted. 202: accepted, the key is still being checked.
console.log(
  `IndexNow answered HTTP ${response.status} for ${urlList.length} pages`,
)
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text())
  process.exit(1)
}
