import { bindToolGate, trackPageVisit } from "./main.js";

trackPageVisit("ip-locator", "IP Locator", location.href);

async function lookupIp(ip = "") {
  const endpoint = ip.trim() ? `https://ipwho.is/${encodeURIComponent(ip.trim())}` : "https://ipwho.is/";
  const res = await fetch(endpoint);
  const data = await res.json();
  const box = document.getElementById("ip-result");
  if (!data.success) {
    box.innerHTML = `<div class="card"><p>${data.message || "Lookup failed."}</p></div>`;
    return;
  }
  const items = [
    ["IP", data.ip],
    ["Country", `${data.country || "-"} (${data.country_code || ""})`],
    ["Region / City", `${data.region || "-"} / ${data.city || "-"}`],
    ["ISP / ASN", `${data.connection?.isp || "-"} (${data.connection?.asn || "-"})`],
    ["Timezone", data.timezone?.id || "-"],
    ["Coordinates", `${data.latitude ?? "-"}, ${data.longitude ?? "-"}`]
  ];
  box.innerHTML = items.map(([k, v]) => `<div class="card"><span class="badge">${k}</span><h3>${v}</h3></div>`).join("");
}

bindToolGate("ipLocator", (tool) => {
  document.getElementById("tool-heading").textContent = tool.title;
  lookupIp("");
  document.getElementById("ip-lookup-btn").onclick = () => lookupIp(document.getElementById("ip-query").value);
});