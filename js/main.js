import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, DEFAULT_SITE_CONFIG } from "./config.js";

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

let latestConfig = { ...DEFAULT_SITE_CONFIG };

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function trackPageVisit(siteId, siteName = "", url = "") {
  const day = todayKey();
  const guard = `sc_visit_${siteId}_${day}`;
  if (sessionStorage.getItem(guard)) return;
  sessionStorage.setItem(guard, "1");
  if (siteName) runTransaction(ref(db, `sites/${siteId}/name`), (v) => v || siteName);
  if (url) runTransaction(ref(db, `sites/${siteId}/url`), (v) => v || url);
  runTransaction(ref(db, `sites/${siteId}/totalVisits`), (v) => (v || 0) + 1);
  runTransaction(ref(db, `sites/${siteId}/daily/${day}`), (v) => (v || 0) + 1);
}

function applyAdSense(cfg) {
  if (!cfg.adsenseEnabled || !cfg.adsenseClient || document.getElementById("sc-adsense")) return;
  const s = document.createElement("script");
  s.id = "sc-adsense";
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cfg.adsenseClient)}`;
  document.head.appendChild(s);
}

function setupLegalModal(cfg) {
  const modal = document.getElementById("legal-modal");
  const titleEl = document.getElementById("legal-title");
  const bodyEl = document.getElementById("legal-body");
  const closeBtn = document.getElementById("legal-close-btn");
  if (!modal || !titleEl || !bodyEl || !closeBtn) return;

  document.querySelectorAll("[data-legal]").forEach((link) => {
    link.onclick = (e) => {
      e.preventDefault();
      const type = link.getAttribute("data-legal");
      titleEl.textContent = type === "terms" ? "Terms of Service" : "Privacy Policy";
      bodyEl.textContent = type === "terms" ? cfg.termsText : cfg.privacyText;
      modal.classList.add("open");
    };
  });
  closeBtn.onclick = () => modal.classList.remove("open");
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };
}

function renderDynamicNav(pagesObj) {
  const holder = document.getElementById("dynamic-nav-links");
  if (!holder) return;
  const entries = Object.entries(pagesObj || {}).filter(([, p]) => p && p.enabled !== false);
  holder.innerHTML = entries.map(([slug, p]) => {
    const href = p.externalUrl ? p.externalUrl : `page.html?slug=${encodeURIComponent(slug)}`;
    const target = p.externalUrl ? ` target="_blank" rel="noopener"` : "";
    return `<a class="nav-link" href="${href}"${target}>${p.title || slug}</a>`;
  }).join("");
}

function renderCustomPagesGrid(pagesObj) {
  const grid = document.getElementById("custom-pages-grid");
  if (!grid) return;
  const entries = Object.entries(pagesObj || {}).filter(([, p]) => p && p.enabled !== false);
  if (!entries.length) {
    grid.innerHTML = `<div class="card"><p style="color:var(--muted);">No admin-created pages yet.</p></div>`;
    return;
  }
  grid.innerHTML = entries.map(([slug, p]) => {
    const href = p.externalUrl ? p.externalUrl : `page.html?slug=${encodeURIComponent(slug)}`;
    const target = p.externalUrl ? ` target="_blank" rel="noopener"` : "";
    return `
      <article class="card">
        <span class="badge">${p.badge || "Custom Page"}</span>
        <h3>${p.title || slug}</h3>
        <p style="color:var(--muted);">${p.summary || "Created from JS SignalCraft Admin Panel."}</p>
        <a class="btn" href="${href}"${target}>Open Page</a>
      </article>`;
  }).join("");
}

function renderOwnedTools(toolsCfg) {
  const grid = document.getElementById("owned-tools-grid");
  if (!grid) return;
  const defs = [
    { key: "voiceAnalyzer", href: "voice-analyzer.html", fb: DEFAULT_SITE_CONFIG.ownedTools.voiceAnalyzer },
    { key: "codeDecoder", href: "code-decoder.html", fb: DEFAULT_SITE_CONFIG.ownedTools.codeDecoder },
    { key: "ipLocator", href: "ip-locator.html", fb: DEFAULT_SITE_CONFIG.ownedTools.ipLocator }
  ];

  grid.innerHTML = defs.map(({ key, href, fb }) => {
    const t = { ...fb, ...(toolsCfg?.[key] || {}) };
    if (!t.enabled) return "";
    const status = t.maintenance ? "Maintenance" : (t.adLock ? "Ad-Locked" : "Live");
    return `
      <article class="card">
        <span class="badge">${t.badge || "Core"} · ${status}</span>
        <h3>${t.title}</h3>
        <p style="color:var(--muted);line-height:1.5;">${t.desc}</p>
        <a class="btn" href="${href}">Launch</a>
      </article>`;
  }).join("") || `<div class="card"><p>All core tools are off.</p></div>`;
}

function renderConnectedSites(sitesObj) {
  const grid = document.getElementById("connected-sites-grid");
  if (!grid) return;
  const skip = new Set(["js-signalcraft", "voice-analyzer", "code-decoder", "ip-locator"]);
  const entries = Object.entries(sitesObj || {}).filter(([id, s]) => !skip.has(id) && s?.url);
  if (!entries.length) {
    grid.innerHTML = `<div class="card"><p style="color:var(--muted);">No external connected sites yet.</p></div>`;
    return;
  }
  grid.innerHTML = entries.map(([id, s]) => `
    <article class="card">
      <span class="badge">Connected</span>
      <h3>${s.name || id}</h3>
      <p style="color:var(--muted);">Visits: <strong>${s.totalVisits || 0}</strong></p>
      <a class="btn secondary" href="${s.url}" target="_blank" rel="noopener">Visit</a>
    </article>`).join("");
}

function renderConfig(raw) {
  const cfg = {
    ...DEFAULT_SITE_CONFIG,
    ...(raw || {}),
    ownedTools: {
      voiceAnalyzer: { ...DEFAULT_SITE_CONFIG.ownedTools.voiceAnalyzer, ...(raw?.ownedTools?.voiceAnalyzer || {}) },
      codeDecoder: { ...DEFAULT_SITE_CONFIG.ownedTools.codeDecoder, ...(raw?.ownedTools?.codeDecoder || {}) },
      ipLocator: { ...DEFAULT_SITE_CONFIG.ownedTools.ipLocator, ...(raw?.ownedTools?.ipLocator || {}) }
    }
  };
  latestConfig = cfg;

  document.title = cfg.companyName;
  document.documentElement.style.setProperty("--accent", cfg.accentColor || "#00e5ff");
  if (cfg.bgUrl) {
    document.body.style.backgroundImage = `linear-gradient(rgba(5,9,20,0.88),rgba(5,9,20,0.94)),url("${cfg.bgUrl}")`;
  }

  const logo = document.getElementById("site-logo");
  if (logo) {
    if (cfg.logoUrl) { logo.src = cfg.logoUrl; logo.style.display = "block"; }
    else { logo.style.display = "none"; }
  }

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText("site-name", cfg.companyName);
  setText("hero-title", `${cfg.companyName} Portal`);
  setText("announcement", cfg.announcement || "");
  setText("owner-note", `© ${new Date().getFullYear()} ${cfg.companyName} — Owner: ${cfg.ownerName}`);

  const contact = document.getElementById("contact-email");
  if (contact) {
    contact.textContent = cfg.contactEmail;
    contact.href = `mailto:${cfg.contactEmail}`;
  }

  setupLegalModal(cfg);
  applyAdSense(cfg);

  const main = document.getElementById("portal-main");
  if (main && cfg.maintenanceMode) {
    main.innerHTML = `<div class="card locked-box"><h2>Maintenance Mode</h2><p>${cfg.companyName} is updating.</p></div>`;
    return cfg;
  }

  renderOwnedTools(cfg.ownedTools);
  return cfg;
}

export function bindToolGate(toolKey, onAllowed) {
  onValue(ref(db, "config"), (snap) => {
    const raw = snap.val() || {};
    const cfg = renderConfig(raw);
    const tool = cfg.ownedTools[toolKey];
    const gate = document.getElementById("tool-gate");
    const workspace = document.getElementById("tool-workspace");

    if (!tool.enabled) {
      workspace.style.display = "none";
      gate.innerHTML = `<div class="card locked-box"><h2>Disabled</h2><p>Turned off from Admin Panel.</p></div>`;
      return;
    }
    if (tool.maintenance) {
      workspace.style.display = "none";
      gate.innerHTML = `<div class="card locked-box"><h2>Maintenance</h2><p>${tool.title} is under maintenance.</p></div>`;
      return;
    }
    const unlocked = !tool.adLock || sessionStorage.getItem(`sc_unlock_${toolKey}`) === "1";
    if (!unlocked) {
      workspace.style.display = "none";
      gate.innerHTML = `
        <div class="card locked-box">
          <span class="badge">Ad-Lock</span>
          <h2>Unlock ${tool.title}</h2>
          <button id="unlock-tool-btn" class="btn">Continue</button>
        </div>`;
      document.getElementById("unlock-tool-btn")?.addEventListener("click", () => {
        sessionStorage.setItem(`sc_unlock_${toolKey}`, "1");
        renderConfig(raw);
      });
      return;
    }
    gate.innerHTML = "";
    workspace.style.display = "block";
    if (onAllowed) onAllowed(tool);
  });
}

onValue(ref(db, "config"), (snap) => renderConfig(snap.val()));
onValue(ref(db, "customPages"), (snap) => {
  const val = snap.val() || {};
  renderDynamicNav(val);
  renderCustomPagesGrid(val);
});
if (document.getElementById("connected-sites-grid")) {
  trackPageVisit("js-signalcraft", "JS SignalCraft", location.href);
  onValue(ref(db, "sites"), (snap) => renderConnectedSites(snap.val()));
}