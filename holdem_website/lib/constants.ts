export const WEBSITE_URL = 'https://holdem.iamzub.in'
export const GITHUB_REPO = 'https://github.com/iamzubin/holdem'

// Microsoft Store listing. `cid` tags installs that came from the website in
// Partner Center's acquisition reports.
export const STORE_PRODUCT_ID = '9NPKBTJ0SZ05'
export const STORE_URL = `https://apps.microsoft.com/detail/${STORE_PRODUCT_ID}?cid=website`
// One-time purchase. The price varies by region, so show it in USD only.
export const STORE_PRICE = '$4.99'
// Offered by the Store since 2026-12-24. Windows ends it, not Holdem.
export const STORE_TRIAL = '7-day free trial'
// The version the Store has live. Change it only once the Store shows it.
export const STORE_VERSION = '1.0.1'

// The open-source build on GitHub. It stays on the 3.3.0 feature set and only
// gets bug fixes; new features ship in the Store version.
export const OSS_VERSION = '3.3.1'
export const DOWNLOAD_URL_FALLBACK = `${GITHUB_REPO}/releases/download/${OSS_VERSION}/holdem_${OSS_VERSION}_x64-setup.exe`
export const OSS_SECTION_PATH = '/download#open-source'
