// SignalCraft - firebase.js - Admin Control Center Connection!
// Eita diye Admin Panel theke Sob Control Hobe - Background, Tools, Ads, Pages!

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
try{ firebase.analytics(); }catch(e){}
const db = firebase.database();

const COMPANY_SERVER = "https://js-signalcraft-server.onrender.com";
const MY_SITE_ID = "main";
const OWNER_EMAIL = "jsakir21@gmail.com";

// Default Config - Admin Panel theke bodlano na hole eita cholbe!
let SITE_CONFIG = {
  background: "#040818",
  backgroundImage: "",
  theme: "dark",
  adsEnabled: true,
  adsenseClient: "ca-pub-XXXXXXXXXXXXXXXX",
  adsenseSlot: "XXXXXXXXXX",
  toolsEnabled: {},
  siteName: "SignalCraft",
  heroTitle: "Is Your Site Safe?",
  showStats: true
};

// Admin Panel theke Config ana - Background, Tools, Ads - Sob!
function loadSiteConfig(){
  db.ref("siteConfig/main").once("value", (snap)=>{
    let cfg = snap.val();
    if(cfg){
      SITE_CONFIG = Object.assign({}, SITE_CONFIG, cfg);
      applySiteConfig();
    }
  });
  // Live - Admin bodlalei site bodle jabe - Refresh lagbe na!
  db.ref("siteConfig/main").on("value", (snap)=>{
    let cfg = snap.val();
    if(cfg){
      SITE_CONFIG = Object.assign({}, SITE_CONFIG, cfg);
      applySiteConfig();
    }
  });
  // Dynamic Pages - Admin theke Notun Page!
  db.ref("pages").on("value", (snap)=>{
    let pages = snap.val() || {};
    renderDynamicPages(pages);
  });
}

function applySiteConfig(){
  // 1. Background Change - Admin theke!
  if(SITE_CONFIG.background){
    document.body.style.background = SITE_CONFIG.background;
    document.querySelector(".hero").style.background = SITE_CONFIG.background;
  }
  if(SITE_CONFIG.backgroundImage){
    document.body.style.backgroundImage = "url(" + SITE_CONFIG.backgroundImage + ")";
    document.body.style.backgroundSize = "cover";
  } else {
    document.body.style.backgroundImage = "none";
  }
  // 2. Ads ON/OFF - Admin theke!
  let ads1 = document.getElementById("ads1");
  let ads2 = document.getElementById("ads2");
  if(SITE_CONFIG.adsEnabled === false){
    if(ads1) ads1.style.display = "none";
    if(ads2) ads2.style.display = "none";
    let s = document.getElementById("adsenseScript");
    if(s) s.remove();
  } else {
    if(ads1) ads1.style.display = "block";
    if(ads2) ads2.style.display = "block";
  }
  // 3. Tools ON/OFF - Admin theke! - Eita script.js e use hobe!
  console.log("Site Config Loaded - Admin Control ON ✅ - Background: " + SITE_CONFIG.background + " - Ads: " + SITE_CONFIG.adsEnabled);
}

function renderDynamicPages(pages){
  let box = document.getElementById("dynamicPages");
  if(!box) return;
  box.innerHTML = "";
  for(let id in pages){
    let p = pages[id];
    if(p.enabled === false) continue;
    let div = document.createElement("div");
    div.className = "dynamic-page";
    div.innerHTML = "<h2>" + (p.title || id) + "</h2><p>" + (p.content || "") + "</p>";
    box.appendChild(div);
  }
}

function trackVisit(){
  fetch(COMPANY_SERVER + "/api/hub/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ siteId: MY_SITE_ID, event: "visit", page: location.pathname })
  }).catch(()=>{});
  try{
    db.ref("visits").push({ site: MY_SITE_ID, page: location.pathname, time: new Date().toISOString(), ua: navigator.userAgent });
    db.ref("stats/totalVisits").transaction((v)=>(v || 0) + 1);
  }catch(e){}
}

function trackToolUse(toolName, url){
  fetch(COMPANY_SERVER + "/api/hub/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ siteId: MY_SITE_ID, event: "tool_used", tool: toolName, page: url })
  }).catch(()=>{});
  try{
    db.ref("toolsUsed").push({ tool: toolName, url: url, time: new Date().toISOString(), site: MY_SITE_ID });
    db.ref("stats/totalToolsUsed").transaction((v)=>(v || 0) + 1);
  }catch(e){}
}

async function loadCompanyStats(){
  try{
    let res = await fetch(COMPANY_SERVER + "/api/hub/stats");
    let data = await res.json();
    let v = document.getElementById("statVisits");
    let t = document.getElementById("statTools");
    let s = document.getElementById("statSites");
    if(v) v.innerText = data.totalVisits || 0;
    if(t) t.innerText = data.totalToolsUsed || 0;
    if(s) s.innerText = data.totalWebsites || 3;
  }catch(e){}
}