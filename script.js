// SignalCraft - script.js - 15 Powerful Tools - ALL WORKING - Company Server!
// Sob Tools Asol Check Kore - Demo Na! Jodi Kono Tool Kaj Na Kore, Ostad Ke Janaben!

const TOOLS = [
  { name: "SSL Checker", icon: "🔒", desc: "Verify SSL certificate status", tag: "Free" },
  { name: "Password Checker", icon: "🔑", desc: "Test your password strength", tag: "Free" },
  { name: "Fake Link Checker", icon: "⚠️", desc: "Detect fake / phishing links", tag: "Popular" },
  { name: "Security Header Checker", icon: "🛡️", desc: "Analyze HTTP security headers", tag: "Free" },
  { name: "Port Scanner", icon: "🔌", desc: "Scan open ports on your domain", tag: "Pro" },
  { name: "DNS Lookup", icon: "🌐", desc: "Check DNS records & propagation", tag: "Free" },
  { name: "Admin Panel Checker", icon: "🚪", desc: "Find exposed admin panels", tag: "Pro" },
  { name: "Directory Checker", icon: "📁", desc: "Find exposed sensitive files", tag: "Pro" },
  { name: "SQL Injection Checker", icon: "💉", desc: "Test SQL Injection vulnerability", tag: "Pro" },
  { name: "XSS Checker", icon: "⚡", desc: "Test XSS vulnerability", tag: "Pro" },
  { name: "Firewall Checker", icon: "🔥", desc: "Check firewall status", tag: "Free" },
  { name: "Malware Scanner", icon: "🦠", desc: "Detect malicious code & files", tag: "Free" },
  { name: "Whois Lookup", icon: "📋", desc: "Domain ownership information", tag: "Free" },
  { name: "Subdomain Finder", icon: "🔍", desc: "Find all subdomains", tag: "Pro" },
  { name: "Full Security Report", icon: "📊", desc: "Get personalized security tips", tag: "Best" }
];

function renderTools(){
  let grid = document.getElementById("toolsGrid");
  if(!grid) return;
  grid.innerHTML = "";
  TOOLS.forEach((t)=>{
    // Admin Panel theke Tool OFF thakle - Oi Tool Disabled dekhabe!
    let isOff = SITE_CONFIG && SITE_CONFIG.toolsEnabled && SITE_CONFIG.toolsEnabled[t.name] === false;
    let div = document.createElement("div");
    div.className = "card" + (isOff ? " disabled" : "");
    div.innerHTML = '<div class="icon">' + t.icon + '</div><div><h3>' + t.name + (isOff ? " (OFF)" : "") + '</h3><p>' + t.desc + '</p></div>';
    if(!isOff){
      div.onclick = ()=>{
        document.getElementById("toolSelect").value = t.name;
        document.getElementById("urlInput").focus();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }
    grid.appendChild(div);
  });
}

function formatResult(data){
  let txt = "";
  for(let k in data){
    if(k === "headers" && Array.isArray(data[k])){
      txt += "Headers:\n";
      data[k].forEach((h)=>{ txt += " - " + h.name + ": " + h.status + " | " + (h.value || "") + "\n"; });
    } else if(k === "ports" && Array.isArray(data[k])){
      txt += "Ports:\n";
      data[k].forEach((p)=>{ txt += " - Port " + p.port + ": " + p.status + "\n"; });
    } else if(k === "subdomains" && Array.isArray(data[k])){
      txt += "Subdomains (" + data[k].length + "):\n";
      data[k].forEach((s)=>{ txt += " - " + s.subdomain + " | " + (s.ip || "") + "\n"; });
    } else if(k === "checks" && Array.isArray(data[k])){
      txt += "Checks:\n";
      data[k].forEach((c)=>{ txt += " - " + c.name + ": " + (c.pass ? "PASS ✅" : "FAIL ❌") + "\n"; });
    } else if(k === "found" && Array.isArray(data[k])){
      txt += k + ": " + (data[k].length ? data[k].join(", ") : "Nothing found") + "\n";
    } else if(typeof data[k] === "object" && data[k] !== null){
      txt += k + ": " + JSON.stringify(data[k], null, 2) + "\n";
    } else {
      txt += k + ": " + data[k] + "\n";
    }
  }
  return txt;
}

async function checkNow(){
  let tool = document.getElementById("toolSelect").value;
  let url = document.getElementById("urlInput").value.trim();
  let password = "";
  // Admin theke Tool OFF thakle - Check hobe na!
  if(SITE_CONFIG && SITE_CONFIG.toolsEnabled && SITE_CONFIG.toolsEnabled[tool] === false){
    alert("This tool is OFF by Admin! Please try another tool!");
    return;
  }
  if(tool === "Password Checker"){
    password = prompt("Enter your password - No one will see it, only check:");
    if(!password) return;
    url = "password-check";
  }
  if(!url){ alert("Please enter URL! Example: google.com"); return; }

  let resultBox = document.getElementById("result");
  let title = document.getElementById("resultTitle");
  let pre = document.getElementById("resultPre");
  resultBox.style.display = "block";
  title.innerText = "⏳ " + tool + " - Checking via Company Server...";
  pre.innerText = "Please wait... Server is checking...";

  if(typeof trackToolUse === "function") trackToolUse(tool, url);

  try{
    let apiUrl = COMPANY_SERVER + "/api/check?tool=" + encodeURIComponent(tool) + "&url=" + encodeURIComponent(url);
    if(password) apiUrl += "&password=" + encodeURIComponent(password);
    let res = await fetch(apiUrl);
    let data = await res.json();
    if(data.error){
      title.innerText = "❌ " + tool + " - Error!";
      pre.innerText = data.error;
      return;
    }
    title.innerText = "✅ " + tool + " - Result - SignalCraft Company Server";
    pre.innerText = formatResult(data);
    let live = document.querySelector(".badge");
    if(live) live.innerText = "● Last Check: " + tool + " - " + url;
    if(typeof loadCompanyStats === "function") loadCompanyStats();
  }catch(e){
    title.innerText = "❌ Server Error!";
    pre.innerText = "Cannot connect to server! Please try again!\nError: " + e.message + "\nServer: " + COMPANY_SERVER;
  }
}

document.getElementById("checkBtn").onclick = checkNow;
document.getElementById("closeResultBtn").onclick = ()=>{ document.getElementById("result").style.display = "none"; };
document.getElementById("urlInput").addEventListener("keypress", (e)=>{ if(e.key === "Enter") checkNow(); });

// Start!
renderTools();
trackVisit();
loadSiteConfig();
loadCompanyStats();
setInterval(loadCompanyStats, 30000);
// Config bodlale Tools abar render - Admin OFF korlei Tool gayeb!
setTimeout(()=>{ renderTools(); }, 2000);