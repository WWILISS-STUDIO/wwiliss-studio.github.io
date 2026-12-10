(()=>{
"use strict";
const id="G-TCLV63T1YZ", key="wwiliss-analytics-consent-v2", lifetime=180*86400000;
let consent=null, loaded=false;
try{const v=JSON.parse(localStorage.getItem(key));if(v&&["yes","no"].includes(v.choice)&&Date.now()-v.time<lifetime)consent=v.choice;}catch{}
const safeLocation=()=>location.origin+location.pathname;
function referrer(){try{const u=new URL(document.referrer);return u.origin+"/";}catch{return "";}}
function event(name,params={}){if(consent==="yes"&&loaded)window.gtag("event",name,{...params,page_location:safeLocation(),page_referrer:referrer()});}
function analytics(){
 if(consent!=="yes"||loaded)return;
 loaded=true;window["ga-disable-"+id]=false;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 gtag("js",new Date());
 gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:safeLocation(),page_referrer:referrer()});
 event("page_view");
 const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.append(s);
}
function clearCookies(){for(const c of document.cookie.split(";")){const n=c.split("=")[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const domain of ["",location.hostname,"."+location.hostname])document.cookie=n+"=; Max-Age=0; path=/"+(domain?"; domain="+domain:"");}}}
const panel=document.createElement("section");panel.setAttribute("aria-label","Privacy / Privatumas");
panel.style.cssText="position:fixed;bottom:12px;left:12px;right:12px;max-width:650px;max-height:80vh;overflow:auto;margin:auto;z-index:9999;background:#141414;color:#fff;border:1px solid #d6aa3d;border-radius:12px;padding:12px 14px";
const message=document.createElement("p"),policy=document.createElement("a"),yes=document.createElement("button"),no=document.createElement("button");
message.style.cssText="margin:0 0 8px;font-size:.9rem;line-height:1.45";
policy.style.cssText="display:block;color:#f3cf68;text-decoration:underline;margin-bottom:6px";
panel.append(message,policy,yes,no);
for(const b of [yes,no]){b.type="button";b.style.cssText="background:#222;color:#fff;border:1px solid #d6aa3d;border-radius:6px;padding:8px 12px;min-height:44px;margin:3px;cursor:pointer";}
const settings=document.querySelector("#privacy-settings");
function labels(){const lt=document.documentElement.lang==="lt";settings.textContent=lt?"Privatumo nustatymai":"Privacy settings";message.textContent=lt?"Google Analytics padeda matuoti apsilankymus ir paspaudimus tik jums sutikus. Pasirinkimą galite bet kada pakeisti.":"Google Analytics measures visits and clicks only with your consent. You can change your choice anytime.";policy.textContent=lt?"Privatumo politika":"Privacy notice";policy.href=lt?"privacy.html#lt":"privacy.html#en";yes.textContent=lt?"Sutinku":"Accept";no.textContent=lt?"Atsisakau":"Decline";const footer=document.querySelector("#privacy-notice");if(footer){footer.textContent=policy.textContent;footer.href=policy.getAttribute("href");}}
function choose(v){const previous=consent;consent=v;try{localStorage.setItem(key,JSON.stringify({choice:v,time:Date.now()}));}catch{}panel.hidden=true;settings.focus();if(v==="yes"){if(loaded){window["ga-disable-"+id]=false;gtag("consent","update",{analytics_storage:"granted"});if(previous!=="yes")event("page_view");}else analytics();}else{window["ga-disable-"+id]=true;if(loaded)gtag("consent","update",{analytics_storage:"denied"});clearCookies();if(loaded){/* Keep tracking disabled even when storage is unavailable. */}}}
yes.onclick=()=>choose("yes");no.onclick=()=>choose("no");document.body.append(panel);labels();panel.hidden=consent!==null;settings.onclick=()=>{labels();panel.hidden=false;yes.focus();};
for(const frame of document.querySelectorAll("iframe[data-src]")){const button=document.createElement("button");button.type="button";button.style.cssText="padding:12px;border:1px solid #d6aa3d;background:#151515;color:#fff;border-radius:8px";const provider=frame.dataset.src.includes("spotify")?"Spotify":"YouTube";const label=()=>{button.textContent=document.documentElement.lang==="lt"?"Įkelti "+provider+" (išorinė paslauga)":"Load "+provider+" (external service)";};label();frame.hidden=true;frame.before(button);button.onclick=()=>{event("player_load",{provider:provider.toLowerCase()});frame.src=frame.dataset.src;frame.hidden=false;button.remove();};new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}
document.addEventListener("click",e=>{const el=e.target.closest("a,button[data-lang]");if(!el)return;if(el.dataset.lang){if(el.dataset.lang!==document.documentElement.lang)event("language_change",{language:el.dataset.lang});return;}const href=el.getAttribute("href")||"";if(href==="#orders"||href==="./lt/#orders")event("custom_song_click");else if(href.startsWith("mailto:"))event("email_click");else if(el.closest("#orders")&&href.includes("beacons.ai"))event("order_form_click");else{try{const h=new URL(el.href).hostname;if(h==="open.spotify.com")event("spotify_click");else if(["youtube.com","www.youtube.com","music.youtube.com"].includes(h))event("youtube_click");}catch{}}},true);
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
if(consent!=="yes")clearCookies();analytics();
})();
