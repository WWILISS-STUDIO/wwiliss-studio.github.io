(()=> {
"use strict";
// Leave blank until the owner supplies the GA4 web stream measurement ID.
const measurementId = "";
const key = "wwiliss-analytics-consent-v1";
let consent = null;
try { consent = localStorage.getItem(key); } catch {}
let loaded = false;
function analytics() {
 if (consent !== "yes" || !/^G-[A-Z0-9]+$/.test(measurementId) || loaded) return;
 loaded = true;
 window["ga-disable-"+measurementId] = false;
 window.dataLayer = window.dataLayer || [];
 window.gtag = function(){window.dataLayer.push(arguments)};
 gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 gtag("js",new Date());
 gtag("config",measurementId,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false});
 gtag("event","page_view",{page_location:location.origin+location.pathname,page_referrer:""});
 const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(measurementId);document.head.append(s);
}
const panel=document.createElement("section");
panel.setAttribute("aria-label","Privacy / Privatumas");
panel.style.cssText="position:fixed;bottom:12px;left:12px;right:12px;max-width:650px;margin:auto;z-index:9999;background:#141414;color:#fff;border:1px solid #d6aa3d;border-radius:12px;padding:18px;box-shadow:0 4px 24px #0008";
const message=document.createElement("p");panel.append(message);
const yes=document.createElement("button"),no=document.createElement("button");
for(const b of [yes,no]){b.type="button";b.style.cssText="background:#222;color:#fff;border:1px solid #d6aa3d;border-radius:6px;padding:10px;margin:5px;cursor:pointer";panel.append(b);}
function labels(){const lt=document.documentElement.lang==="lt";document.querySelector("#privacy-settings").textContent=lt?"Privatumo nustatymai":"Privacy settings";message.textContent=!measurementId?(lt?"Lankomumo statistika šiuo metu išjungta.":"Visitor analytics is currently disabled."):lt?"Pasirinktinė Google Analytics statistika padeda suprasti svetainės lankomumą. Galite sutikti arba atsisakyti. Pasirinkimą bet kada pakeisite privatumo nustatymuose.":"Optional Google Analytics helps us understand website visits. Accept or decline; change your choice anytime in privacy settings.";yes.textContent=lt?"Sutinku":"Accept";no.textContent=!measurementId?(lt?"Uždaryti":"Close"):(lt?"Atsisakau":"Decline");yes.hidden=!measurementId;}
function choose(v){consent=v;try{localStorage.setItem(key,v)}catch{} panel.hidden=true;if(v==="yes"){if(loaded){window["ga-disable-"+measurementId]=false;window.gtag?.("consent","update",{analytics_storage:"granted"});}else analytics();}else if(loaded){window["ga-disable-"+measurementId]=true;window.gtag?.("consent","update",{analytics_storage:"denied"});for(const c of document.cookie.split(";")){const n=c.split("=")[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const domain of ["",location.hostname,"."+location.hostname])document.cookie=n+"=; Max-Age=0; path=/"+(domain?"; domain="+domain:"");}}}}
yes.onclick=()=>choose("yes");no.onclick=()=>{if(!measurementId){panel.hidden=true;return;}choose("no");};document.body.append(panel);labels();panel.hidden=consent!==null || !measurementId;document.querySelector("#privacy-settings").onclick=()=>{labels();panel.hidden=false;};
for(const frame of document.querySelectorAll("iframe[data-src]")){const button=document.createElement("button");button.type="button";button.style.cssText="padding:12px;border:1px solid #d6aa3d;background:#151515;color:#fff;border-radius:8px";const provider=frame.dataset.src.includes("spotify")?"Spotify":"YouTube";const label=()=>{button.textContent=document.documentElement.lang==="lt"?"Įkelti "+provider+" (išorinė paslauga)":"Load "+provider+" (external service)";};label();frame.hidden=true;frame.before(button);button.onclick=()=>{frame.src=frame.dataset.src;frame.hidden=false;button.remove();};new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});analytics();
})();