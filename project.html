document.addEventListener("DOMContentLoaded", async () => {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  if (document.getElementById("mainSiteVisits")) {
    await trackMainVisit();
  }

  subscribeState((state) => {
    applyDesignState(state.design);
    renderVisitorSummary(state);
    renderHomeProjects(state.projects);
    renderAdSlot(state.ads, state.projects);
  });
});

function applyDesignState(design) {
  if (!design) return;
  if (design.accentPrimary) {
    document.documentElement.style.setProperty("--cyan", design.accentPrimary);
  }
  if (design.accentSecondary) {
    document.documentElement.style.setProperty("--violet", design.accentSecondary);
  }
  if (design.accentTertiary) {
    document.documentElement.style.setProperty("--amber", design.accentTertiary);
  }

  const headline = document.getElementById("heroHeadline");
  const subtext = document.getElementById("heroSubtext");
  if (headline && design.heroHeadline) headline.textContent = design.heroHeadline;
  if (subtext && design.heroSubtext) subtext.textContent = design.heroSubtext;

  const email = design.contactEmail || SC_CONTACT_EMAIL;
  const footerEmail = document.getElementById("footerContactEmail");
  if (footerEmail) {
    footerEmail.textContent = email;
    footerEmail.href = `mailto:${email}`;
  }

  const statsSec = document.getElementById("statsSection");
  const servicesSec = document.getElementById("servicesSection");
  const featuredSec = document.getElementById("featuredSection");
  if (statsSec) statsSec.style.display = design.showStats === false ? "none" : "block";
  if (servicesSec) servicesSec.style.display = design.showServices === false ? "none" : "block";
  if (featuredSec) featuredSec.style.display = design.showFeatured === false ? "none" : "block";

  if (design.stats) {
    setText("statProjects", design.stats.projectsCount || "4+");
    setText("statClients", design.stats.clientsCount || "50+");
    setText("statUptime", design.stats.uptime || "99.9%");
    setText("statSupport", design.stats.support || "24/7");
  }
}

function renderVisitorSummary(state) {
  const projects = state.projects || [];
  const totalProjVisits = projects.reduce((sum, p) => sum + Number(p.visits || 0), 0);
  const activeCount = projects.filter((p) => p.status === "active").length;

  setText("mainSiteVisits", Number(state.siteVisits?.mainSite || 0));
  setText("totalProjectVisits", totalProjVisits);
  setText("activeSitesCount", activeCount);
  setText("linkedSitesCount", projects.length);
}

function renderHomeProjects(projects) {
  const grid = document.getElementById("homeProjectsGrid");
  if (!grid) return;

  const list = (projects || []).slice(0, 6);
  if (!list.length) {
    grid.innerHTML = `<div class="card"><p class="muted">No projects connected yet.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((p) => `
    <article class="card">
      <div style="display:flex; justify-content:space-between; align-items:start; gap:10px; margin-bottom:8px;">
        <h3>${escapeHtml(p.name)}</h3>
        <span class="badge badge-${escapeHtml(p.status)}">${escapeHtml(p.status)}</span>
      </div>
      <p class="muted small" style="margin-bottom:12px;">${escapeHtml(p.description)}</p>
      <div class="muted small" style="margin-bottom:12px;">
        Visits: <strong>${Number(p.visits || 0)}</strong> • Firebase: <strong>${p.firebaseEnabled ? "ON" : "OFF"}</strong> • Ad: <strong>${p.adEnabled ? "ON" : "OFF"}</strong>
      </div>
      <a href="${sanitizeUrl(p.url)}" target="_blank" rel="noopener noreferrer" class="link-accent" onclick="trackProjectVisit('${escapeHtml(p.id)}')">
        Open Project →
      </a>
    </article>
  `).join("");
}

function renderAdSlot(ads, projects = []) {
  const slot = document.getElementById("adSlot");
  if (!slot) return;

  const hasAnySiteAd = (projects || []).some((p) => p.adEnabled);
  if (!ads || (!ads.enabled && !hasAnySiteAd)) {
    slot.innerHTML = "";
    return;
  }

  if (ads.provider === "adsense" && ads.adsenseClient && ads.adsenseSlot) {
    if (!document.getElementById("sc-adsense-js")) {
      const script = document.createElement("script");
      script.id = "sc-adsense-js";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.adsenseClient)}`;
      document.head.appendChild(script);
    }
    slot.innerHTML = `
      <div class="card">
        <ins class="adsbygoogle"
          style="display:block"
          data-ad-client="${escapeHtml(ads.adsenseClient)}"
          data-ad-slot="${escapeHtml(ads.adsenseSlot)}"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>
    `;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (_) {}
  } else if (ads.customHtml) {
    slot.innerHTML = `<div class="card">${ads.customHtml}</div>`;
  } else {
    slot.innerHTML = "";
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(val);
}