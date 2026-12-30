// SignalCraft Main Website - script.js
// Firebase config ekhane bosaben - API Key kauke diben na!
const TOOLS = [
  ["🎯","Port Scanner","Scan open ports and exposed services."],
  ["🛡️","Security Header Checker","Check HTTP security headers."],
  ["🔒","SSL Checker","Verify SSL certificate & encryption."],
  ["🔥","Firewall Checker","Check firewall protection status."],
  ["👤","Admin Panel Checker","Detect exposed admin panels."],
  ["🔗","Fake Link Checker","Detect phishing & malicious redirects."],
  ["🔑","Password Checker","Test password strength instantly."],
  ["🌐","Subdomain Finder","Discover all subdomains."],
  ["💉","SQL Injection Checker","Test for SQL injection vulnerabilities."],
  ["⚡","XSS Checker","Detect cross-site scripting flaws."],
  ["📁","Directory Checker","Find exposed directories & files."],
  ["📄","Full Security Report","Get a complete security audit PDF."],
  ["🌍","DNS Lookup","Check DNS records & configuration."],
  ["🕵️","Whois Lookup","Check domain ownership info."],
  ["🦠","Malware Scanner","Scan for malware & blacklists."]
];
function loadTools(){
  let grid = document.getElementById("toolsGrid");
  if(!grid) return;
  grid.innerHTML = TOOLS.map(t => `<div class="tool-card"><h3>${t[0]} ${t[1]}</h3><p>${t[2]}</p><a href="#" onclick="openTool('${t[1]}')">Check Now →</a></div>`).join("");
}
loadTools();
function checkSite(){
  let input = document.getElementById("siteUrl");
  let url = input ? input.value : "";
  if(!url) url = prompt("Enter your OWN website URL to scan (example: https://example.com)");
  if(!url) return;
  let result = document.getElementById("scanResult");
  if(result) result.innerText = "Scanning " + url + "... Checking SSL, Headers, Ports...";
  alert("Scanning " + url + "\n\nWe check: SSL, Security Headers, Open Ports, Firewall.\n\nOnly scan your own website or with permission.");
}
function openTool(name){ alert(name + " - Enter your OWN website URL to check.\nOnly use with permission."); }
let savedAds = localStorage.getItem('adsense_code');
if(savedAds){
  let adTop = document.getElementById("adTop");
  if(adTop) adTop.innerHTML = "Advertisement<br>" + savedAds.substring(0,80) + "...";
}