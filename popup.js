function getDomain() {
    const domain = document.getElementById("domain").value.trim();
    if (!domain) {
        alert("Please enter a domain.");
        return null;
    }
    return domain;
}

function runDorks(domain, dorks) {
    dorks.forEach(query => {
        const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        chrome.tabs.create({ url });
    });
}

/* =========================
   LOGIN DORKS
========================= */
function loginDorks() {
    const domain = getDomain();
    if (!domain) return;

    const dorks = [
        `site:${domain} inurl:login`,
        `site:${domain} inurl:signin`,
        `site:${domain} inurl:signup`,
        `site:${domain} intitle:"login"`,
        `site:${domain} inurl:auth`
    ];

    runDorks(domain, dorks);
}

/* =========================
   URL PARAMETER DORKS
========================= */
function urlDorks() {
    const domain = getDomain();
    if (!domain) return;

    const dorks = [
        `site:${domain} inurl:"page="`,
        `site:${domain} inurl:"url="`,
        `site:${domain} inurl:"redirect="`,
        `site:${domain} inurl:"next="`,
        `site:${domain} inurl:"return="`,
        `site:${domain} inurl:"id="`
    ];

    runDorks(domain, dorks);
}

/* =========================
   FILE EXTENSION DORKS
========================= */
function fileExtensionDorks() {
    const domain = getDomain();
    if (!domain) return;

    const dorks = [
        `site:${domain} filetype:pdf`,
        `site:${domain} filetype:doc`,
        `site:${domain} filetype:xls`,
        `site:${domain} filetype:sql`,
        `site:${domain} filetype:json`,
        `site:${domain} filetype:xml`
    ];

    runDorks(domain, dorks);
}

/* =========================
   SPECIAL FILES DORKS
========================= */
function specialFileDorks() {
    const domain = getDomain();
    if (!domain) return;

    const dorks = [
        `site:${domain} inurl:robots.txt`,
        `site:${domain} inurl:sitemap.xml`,
        `site:${domain} inurl:.env`,
        `site:${domain} inurl:wp-config.php`,
        `site:${domain} inurl:config`
    ];

    runDorks(domain, dorks);
}

/* =========================
   EVENT LISTENERS
========================= */
document.getElementById("loginBtn").addEventListener("click", loginDorks);
document.getElementById("urlBtn").addEventListener("click", urlDorks);
document.getElementById("fileExtBtn").addEventListener("click", fileExtensionDorks);
document.getElementById("specialBtn").addEventListener("click", specialFileDorks);