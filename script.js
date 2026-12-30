/* SignalCraft Main Website - style.css - PRODUCTION - Design Image Er Motoi! */
*{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Arial,sans-serif}
body{background:#040818;color:#fff;overflow-x:hidden}
a{color:#00e5ff;text-decoration:none}
header{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(4,8,24,0.95);backdrop-filter:blur(10px);border-bottom:1px solid #00e5ff22;display:flex;justify-content:space-between;align-items:center;padding:12px 28px}
.logo{font-size:20px;font-weight:900;letter-spacing:1px;line-height:1}
.logo .logo-icon{display:inline-block;background:linear-gradient(90deg,#00e5ff,#00ff88);color:#000;width:28px;height:28px;text-align:center;border-radius:6px;margin-right:6px;font-weight:900}
.logo span{color:#00e5ff}
.logo small{display:block;color:#64748b;font-size:9px;letter-spacing:3px;margin-top:4px;margin-left:36px}
nav{display:flex;gap:22px;align-items:center}
nav a{font-size:14px;color:#cbd5e1;font-weight:500}
nav a.active{color:#fff;border-bottom:2px solid #00e5ff;padding-bottom:4px}
nav a:hover{color:#00e5ff}
.admin-btn{border:1px solid #334155;padding:7px 16px;border-radius:20px;color:#fff!important}
.search-icon{background:none;border:none;font-size:18px;cursor:pointer}
.hero{margin-top:65px;padding:45px 28px 20px;display:flex;gap:30px;max-width:1300px;margin-left:auto;margin-right:auto}
.hero-left{flex:1.2}
.hero-right{flex:0.8;display:flex;align-items:center;justify-content:center}
.badge{display:inline-block;border:1px solid #00ff8855;color:#00ff88;font-size:12px;padding:6px 12px;border-radius:20px;font-weight:700;letter-spacing:1px;background:#00ff8811}
.hero h1{font-size:56px;line-height:1.1;font-weight:900;margin:18px 0 14px;letter-spacing:-1px}
.hero h1 .cyan{color:#00e5ff}
.hero h1 .gradient{background:linear-gradient(90deg,#00e5ff,#00ff88);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{color:#94a3b8;font-size:16px;line-height:1.6;max-width:520px}
.search-box{margin-top:24px;background:#0a1226;border:1px solid #00e5ff66;border-radius:12px;padding:6px;display:flex;gap:6px;max-width:620px;box-shadow:0 0 30px #00e5ff22}
.search-box select{background:#0f172a;color:#fff;border:none;outline:none;padding:12px;border-radius:8px;font-size:14px;cursor:pointer;max-width:190px}
.search-box input{flex:1;background:transparent;border:none;outline:none;color:#fff;font-size:15px;padding:10px}
.search-box input::placeholder{color:#64748b}
.search-box button{background:linear-gradient(90deg,#00e5ff,#00ff88);border:none;padding:12px 22px;border-radius:9px;font-weight:900;cursor:pointer;font-size:15px;color:#000;white-space:nowrap}
.trust{display:flex;gap:16px;margin-top:16px;flex-wrap:wrap;font-size:13px;color:#94a3b8}
.stats-top{display:flex;gap:22px;margin-top:22px;flex-wrap:wrap;border-top:1px solid #1e293b;padding-top:16px}
.stats-top div b{display:block;font-size:15px;color:#fff}
.stats-top div span{font-size:12px;color:#64748b}
#result{display:none;margin-top:20px;background:#0f172a;border:1px solid #00e5ff55;border-radius:12px;padding:18px;max-width:620px}
#result h3{color:#00e5ff;margin-bottom:10px}
#result pre{white-space:pre-wrap;word-break:break-word;background:#020617;padding:14px;border-radius:9px;font-size:13px;line-height:1.7;color:#e2e8f0;max-height:300px;overflow:auto}
#result button{margin-top:10px;background:#00ff88;border:none;padding:8px 14px;border-radius:7px;font-weight:800;cursor:pointer}
.shield-box{position:relative;width:380px;height:340px;background:radial-gradient(circle,#00e5ff22,transparent 70%)}
.shield{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:150px;filter:drop-shadow(0 0 30px #00e5ff88)}
.shield span{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:60px;color:#00ff88}
.mini-card{position:absolute;background:rgba(10,18,38,0.9);border:1px solid #1e293b;border-radius:10px;padding:10px 14px;font-size:12px;color:#94a3b8;min-width:140px}
.mini-card b{display:block;color:#fff;font-size:13px;margin-top:3px}
.mini-card.top-right{top:10px;right:0}
.mini-card.top-left{top:60px;left:0}
.mini-card.bottom-left{bottom:40px;left:0}
.mini-card.bottom-right{bottom:10px;right:0}
.ads{max-width:900px;margin:18px auto;background:#0a1226;border:1px dashed #334155;border-radius:10px;padding:16px;text-align:center;color:#64748b;font-size:12px}
.ads span{display:block;margin-bottom:6px}
.tools{max-width:1300px;margin:10px auto;padding:10px 28px 20px}
.tools-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;flex-wrap:wrap;gap:10px}
.tools-head h2{font-size:24px}
.tools-head h2 span{color:#00ff88}
.tools-head h2 small{display:block;font-size:13px;color:#94a3b8;font-weight:400;margin-top:4px}
.tools-head a{color:#00e5ff;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.card{background:#0a1226;border:1px solid #1e293b;border-radius:12px;padding:18px 14px;cursor:pointer;transition:0.2s;display:flex;gap:12px;align-items:flex-start}
.card:hover{border-color:#00e5ff;transform:translateY(-3px);box-shadow:0 10px 30px #00e5ff22}
.card.disabled{opacity:0.35;pointer-events:none;filter:grayscale(1)}
.card .icon{font-size:26px;background:#00e5ff11;width:44px;height:44px;min-width:44px;border-radius:9px;display:flex;align-items:center;justify-content:center}
.card h3{font-size:14px;margin-bottom:4px}
.card p{font-size:12px;color:#94a3b8;line-height:1.5}
.company{max-width:1300px;margin:0 auto;padding:20px 28px}
.company h2{text-align:center;font-size:24px;margin-bottom:18px}
.company-box{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.cbox{background:#0a1226;border:1px solid #1e293b;border-radius:12px;padding:18px}
.cbox h3{color:#00e5ff;margin-bottom:8px;font-size:15px}
.cbox p{color:#94a3b8;font-size:13px;line-height:1.6}
.tag{display:inline-block;margin-top:10px;font-size:11px;padding:4px 10px;border-radius:20px;font-weight:700}
.tag.green{background:#00ff8822;color:#00ff88}
.tag.blue{background:#00e5ff22;color:#00e5ff}
.stats-bar{display:flex;justify-content:center;gap:12px;margin-top:18px;flex-wrap:wrap}
.stat{background:#0a1226;border:1px solid #1e293b;border-radius:10px;padding:14px 22px;min-width:130px;text-align:center}
.stat b{display:block;font-size:24px;color:#00e5ff}
.stat span{font-size:12px;color:#94a3b8}
.dynamic-pages{max-width:1300px;margin:0 auto;padding:10px 28px}
.dynamic-page{background:#0a1226;border:1px solid #1e293b;border-radius:12px;padding:20px;margin-bottom:14px}
.dynamic-page h2{color:#00e5ff;margin-bottom:8px}
.dynamic-page p{color:#94a3b8;font-size:14px;line-height:1.7}
footer{margin-top:25px;background:#020617;border-top:1px solid #1e293b;padding:20px 28px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;color:#64748b;font-size:13px}
footer a{color:#94a3b8;margin:0 5px}
@media(max-width:900px){
  .hero{flex-direction:column}
  .hero h1{font-size:38px}
  .grid{grid-template-columns:repeat(2,1fr)}
  .company-box{grid-template-columns:repeat(2,1fr)}
  nav a:not(.admin-btn){display:none}
  .hero-right{display:none}
  .search-box{flex-direction:column}
  .search-box select{max-width:100%}
}