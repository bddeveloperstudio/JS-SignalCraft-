const firebaseConfig = {
  apiKey: "AIzaSyDZyNK-zG3MYPf4bIXZLqTaFvjvf_LVgEc",
  authDomain: "js-signalcraft.firebaseapp.com",
  databaseURL: "https://js-signalcraft-default-rtdb.firebaseio.com",
  projectId: "js-signalcraft",
  storageBucket: "js-signalcraft.firebasestorage.app",
  messagingSenderId: "640265379878",
  appId: "1:640265379878:web:6ae531777cc20663dc46e7",
  measurementId: "G-DHK4FZHBNY"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Default Fallback Data (Firebase এ ডাটা না থাকলেও সাইট ফাঁকা দেখাবে না)
const defaultTools = [
    { tag: "Audio Studio", title: "Voice Analyzer", desc: "Analyze vocal frequency, pitch shifts, and audio waveforms directly in your browser.", link: "voice.html" },
    { tag: "Developer Utility", title: "Code Decoder", desc: "Inspect, decode, and format HTML, CSS, JavaScript, and encoded strings instantly.", link: "decoder.html" },
    { tag: "Network Tool", title: "IP Locator", desc: "Check public IP details, ISP info, and network diagnostics with fast lookup.", link: "ip.html" }
];

const defaultPages = [
    { tag: "Platform Hub", title: "SignalCraft CodeLab", desc: "Step-by-step interactive coding lessons with line-by-line explanations.", link: "#" },
    { tag: "Audio Suite", title: "SlimVox Studio", desc: "Browser-based voice pitch editor and background music mixer.", link: "#" }
];

const defaultSites = [
    { tag: "Live Project", title: "JS SignalCraft Tools", desc: "Main collection of lightweight browser utilities hosted on GitHub Pages.", link: "https://bddeveloperstudio.github.io/" }
];

function renderCards(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!items || items.length === 0) {
        container.innerHTML = `<p class="loading-text">No items available yet.</p>`;
        return;
    }
    container.innerHTML = items.map(item => `
        <article class="card">
            <span class="card-tag">${item.tag || "Utility"}</span>
            <h3>${item.title || "Untitled"}</h3>
            <p>${item.desc || ""}</p>
            <a href="${item.link || "#"}" target="_blank" rel="noopener" class="card-link">Open Utility →</a>
        </article>
    `).join("");
}

// 1. Load Site Settings (Name, Logo, Background, Email, AdSense)
db.ref("siteSettings").on("value", (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    if (data.siteName) {
        document.getElementById("sitePageTitle").textContent = `${data.siteName} | Official Platform`;
        document.getElementById("siteBrandName").textContent = data.siteName;
        document.getElementById("footerBrandName").textContent = data.siteName;
    }
    if (data.heroBadge) document.getElementById("heroBadge").textContent = data.heroBadge;
    if (data.heroTitle) document.getElementById("heroTitle").textContent = data.heroTitle;
    if (data.heroSubtitle) document.getElementById("heroSubtitle").innerHTML = data.heroSubtitle;
    if (data.contactEmail) {
        const emailEl = document.getElementById("footerContactEmail");
        emailEl.textContent = data.contactEmail;
        emailEl.href = `mailto:${data.contactEmail}`;
    }
    if (data.logoUrl) {
        const logoImg = document.getElementById("siteLogoImg");
        logoImg.src = data.logoUrl;
        logoImg.style.display = "block";
    }
    if (data.bgUrl) {
        document.body.style.backgroundImage = `linear-gradient(rgba(7,11,20,0.82), rgba(7,11,20,0.92)), url('${data.bgUrl}')`;
    }
    if (data.adsenseCode) {
        const adSlot = document.getElementById("adsenseHeaderSlot");
        adSlot.innerHTML = data.adsenseCode;
    }
});

// 2. Load Dynamic Sections
db.ref("items/tools").on("value", (snap) => {
    const val = snap.val();
    renderCards(val ? Object.values(val) : defaultTools, "coreToolsGrid");
});

db.ref("items/pages").on("value", (snap) => {
    const val = snap.val();
    renderCards(val ? Object.values(val) : defaultPages, "featuredPagesGrid");
});

db.ref("items/sites").on("value", (snap) => {
    const val = snap.val();
    renderCards(val ? Object.values(val) : defaultSites, "connectedSitesGrid");
});