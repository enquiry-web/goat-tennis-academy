/* Google Analytics loads only after the visitor taps Accept. The choice stays in this browser. */
(function(){
var ID='G-PTGYNVYCFW',KEY='goat-cookie-consent';
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){dataLayer.push(arguments);};
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
function load(){
if(window.__goatGa)return;window.__goatGa=1;
gtag('consent','update',{analytics_storage:'granted'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
gtag('js',new Date());gtag('config',ID,{anonymize_ip:true});
}
var c=null;try{c=localStorage.getItem(KEY);}catch(e){}
if(c==='yes'){load();return;}
if(c==='no')return;
function ask(){
if(document.getElementById('goat-cc'))return;
var b=document.createElement('div');b.id='goat-cc';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie choice');
b.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:70;max-width:560px;margin:0 auto;background:#082F2C;color:#F7F7F2;padding:16px 18px;border-radius:16px;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.3)';
b.innerHTML='We use Google Analytics cookies to see which pages parents and players read. Nothing is set unless you agree. <a href="/privacy" style="color:#D4A73C">Privacy policy</a><div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" data-v="yes" style="background:#D4A73C;color:#0B0D0D;border:0;border-radius:30px;padding:9px 20px;font:600 14px system-ui,sans-serif;cursor:pointer">Accept</button><button type="button" data-v="no" style="background:transparent;color:#F7F7F2;border:1.5px solid #F7F7F2;border-radius:30px;padding:9px 20px;font:600 14px system-ui,sans-serif;cursor:pointer">No thanks</button></div>';
b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;try{localStorage.setItem(KEY,v);}catch(_){}b.remove();if(v==='yes')load();});
document.body.appendChild(b);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ask);else ask();
})();
