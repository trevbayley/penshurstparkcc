// Seasonal theme controller: tapping the club crest on the home page cycles Normal -> Christmas -> Easter -> Halloween.
(function initSeasonThemes(){
 const modes=['normal','christmas','easter','halloween'];
 const now=new Date(),m=now.getMonth()+1,d=now.getDate();
 function easterSunday(year){
  // Gregorian computus (Meeus/Jones/Butcher), returned in local time.
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4;
  const f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4;
  const l=(32+2*e+2*i-h-k)%7,m2=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m2+114)/31),day=((h+l-7*m2+114)%31)+1;
  return new Date(year,month-1,day);
 }
 function isEnglandWalesEasterWeekend(date){
  const easter=easterSunday(date.getFullYear());
  const goodFriday=new Date(easter);goodFriday.setDate(easter.getDate()-2);
  const easterMonday=new Date(easter);easterMonday.setDate(easter.getDate()+1);
  const today=new Date(date.getFullYear(),date.getMonth(),date.getDate());
  return today>=goodFriday&&today<=easterMonday;
 }
 const automatic=((m===12&&d>=12)||(m===1&&d<=6))?'christmas':(isEnglandWalesEasterWeekend(now)?'easter':(((m===10&&d===31)||(m===11&&d<=5))?'halloween':'normal'));
 let current=automatic;
 const PREVIEW_KEY='ppcc-season-preview-v2';
 /* Only a deliberate preview (tapping the club crest) is remembered, and only for this browser session. The automatic date-based season is never stored. The old localStorage key is cleared because earlier versions saved the automatic season there and left visitors stuck in it. */
 try{localStorage.removeItem('ppcc-season-preview')}catch(e){}
 try{const saved=sessionStorage.getItem(PREVIEW_KEY);if(modes.includes(saved))current=saved}catch(e){}
 function apply(mode,{persist=false}={}){
  current=modes.includes(mode)?mode:'normal';
  document.documentElement.classList.toggle('christmas-mode',current==='christmas');
  document.documentElement.classList.toggle('easter-mode',current==='easter');
  document.documentElement.classList.toggle('halloween-mode',current==='halloween');
  if(persist){try{sessionStorage.setItem(PREVIEW_KEY,current)}catch(e){}}
  window.dispatchEvent(new CustomEvent('ppcc:season'));
 }
 window.PPCCSeason={next(){apply(modes[(modes.indexOf(current)+1)%modes.length],{persist:true})}};
 apply(current);
})();

const iso=d=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
// Club data (CFG, CLUB_DATA, honours lists, COACHING_TEAM, TEAM_DIRECTORY) lives in data.js, loaded before this file.
const BOWLING_ENTRIES=BOWLING_RAW.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(\d+)-(\d+)\s+(.+?)\s*$/.exec(part)).filter(Boolean).map(m=>({year,achievement:`${m[1]}/${+m[2]?m[2]:'?'}`,name:m[3]}))});
const BATTING_ENTRIES=BATTING_RAW.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(\d+\*?)\s+(.+?)\s*$/.exec(part)).filter(Boolean).map(m=>({year,achievement:m[1],name:m[2]}))});
const AVERAGE_ENTRIES=AVERAGE_RAW.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(?:(\d+(?:\.\d+)?)\s+)?(\S.*?)\s*$/.exec(part)).filter(Boolean).map(m=>({year,achievement:m[1]||'',name:m[2]}))});
const statEntries=raw=>raw.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(\S.*?)\s+(\d+)\s+(\d+)\s*$/.exec(part)).filter(Boolean).map(m=>({year,name:m[1],ct:+m[2],x:+m[3],total:+m[2]+ +m[3]}))});
const FIELDING_ENTRIES=statEntries(FIELDING_RAW),KEEPING_ENTRIES=statEntries(KEEPING_RAW);
const HONOURS_BOARD=[
...HONOURS_ROLES,
 {title:'Bowling Honours',kind:'performance',grouped:true,metric:'wickets',entries:BOWLING_ENTRIES},
 {title:'Batting - Top Scores',kind:'performance',grouped:true,metric:'score',entries:BATTING_ENTRIES},
 {title:'Batting - Average',kind:'performance',grouped:true,metric:'score',noValue:true,note:'Top batting average of each year.',entries:AVERAGE_ENTRIES},
 {title:'Fielding Honours',kind:'fielding',second:['Run outs','RO','ro'],who:'fielder',min:10,entries:FIELDING_ENTRIES},
 {title:'Wicket-Keeping Honours',kind:'fielding',second:['Stumpings','St','st'],who:'wicket-keeper',min:5,entries:KEEPING_ENTRIES}
];
const S=CLUB_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safeHref=(value,allowed=['https:'])=>{
 try{
  const raw=String(value??'').trim();
  const url=new URL(raw,location.href);
  if(!allowed.includes(url.protocol))return '#';
  return esc(url.href);
 }catch{return '#'}
};
const externalLink=(url,label,{allowed=['https:'],className='',title='',ariaLabel='',rawLabel=false}={})=>`<a${className?` class="${esc(className)}"`:''} href="${safeHref(url,allowed)}" target="_blank" rel="noopener noreferrer"${title?` title="${esc(title)}"`:''}${ariaLabel?` aria-label="${esc(ariaLabel)}"`:''}>${rawLabel?label:esc(label)}</a>`;
const safeAsset=value=>{
 const raw=String(value??'').trim();
 if(!raw||raw.startsWith('//')||raw.includes('\\'))return '';
 // Local static assets are deliberately relative to index.html. This also works when previewed via file://.
 if(/^(?:\.\/)?media\/[A-Za-z0-9_./-]+$/i.test(raw)&&!raw.split('/').includes('..'))return esc(raw);
 try{
  const url=new URL(raw,location.href);
  if(!['http:','https:'].includes(url.protocol)||url.origin!==location.origin)return '';
  return esc(url.href);
 }catch{return ''}
};
const fmtLong=d=>new Date(d+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const fmt=d=>new Date(d+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const today=iso(new Date());
const recentEventCutoff=()=>iso(new Date(Date.now()-30*24*60*60*1000));
const isPH=u=>!u||/^https?:\/\/(?:www\.)?example\.com(?:\/|$)/i.test(u);
const pages={home,aboutus,history:historyPage,members,teams,joinus,fundraising};
const routeCleanups=[];
const registerRouteCleanup=fn=>routeCleanups.push(fn);
let pendingJump=null;
const teamHistoryItems=()=>{const all=CFG.teamPhotos||[],newest=Math.max(...all.map(x=>Number(x.season)),0);return all.filter(x=>Number(x.season)<newest).sort((a,b)=>Number(b.season)-Number(a.season))};
const eventHistoryItems=()=>{const cutoff=recentEventCutoff();return S.ev.filter(event=>event.date<cutoff).sort((a,b)=>b.date.localeCompare(a.date))};
function cleanupRoute(){while(routeCleanups.length){try{routeCleanups.pop()()}catch(error){console.error('Route cleanup failed',error)}}}
/* Clean URLs: every page lives at <site folder>/<name>/ (home is the folder itself), e.g. /history/. The site folder is worked out from where app.js was loaded, so the site also works from a sub-folder. Old hash links such as /#history still work and are upgraded to the clean form. Opened straight from disk (file://), browsers cannot show a different address per page, so the address stays on index.html (no #) while Back/Forward still work. */
const SITE_ORIGIN='https://penshurstparkcc.com';
const HASH_MODE=location.protocol==='file:';
const BASE=(()=>{try{const src=document.currentScript&&document.currentScript.src;if(src)return new URL('.',src).pathname}catch(e){}return '/'})();
// Every page other than Home is built with a <base> tag so relative image paths resolve from the site root. Home has none, so after moving from Home to another page by menu or search, images added to the page pointed at /history/media/... and broke. Add the same <base> here.
if(!HASH_MODE&&!document.querySelector('base')){try{const b=document.createElement('base');b.href=BASE;document.head.prepend(b)}catch(e){}}
const ROUTE_LOOKUP={...Object.fromEntries(Object.keys(pages).map(k=>[k.toLowerCase(),k])),join:'joinus'}; // 'join' keeps old links working
const urlFor=k=>HASH_MODE?'#'+k:(k==='home'?BASE:`${BASE}${k}/`);
const legacyHashKey=()=>ROUTE_LOOKUP[location.hash.slice(1).toLowerCase()]||null;
function segOf(path){const rest=path.startsWith(BASE)?path.slice(BASE.length):path.replace(/^\/+/,'');const seg=rest.replace(/\/+$/,'').split('/')[0];return seg==='index.html'?'':seg}
function keyFromPath(path){const seg=segOf(path);return seg?(ROUTE_LOOKUP[seg.toLowerCase()]||null):'home'}
function currentKey(){if(HASH_MODE){const st=history.state&&history.state.page;return legacyHashKey()||(st&&ROUTE_LOOKUP[String(st).toLowerCase()])||'home'}return (segOf(location.pathname)===''&&legacyHashKey())||keyFromPath(location.pathname)||'home'}
let cur=currentKey();
function syncUrl(){if(HASH_MODE){if(legacyHashKey()){try{history.replaceState({page:cur},'',location.pathname+location.search)}catch(e){}}return}const legacy=legacyHashKey();if(location.pathname!==urlFor(cur)||legacy){try{history.replaceState(null,'',urlFor(cur)+location.search+(legacy?'':location.hash))}catch(e){}}}
function nav(){const p=cur;
 const labels={home:'Home',aboutus:'About us',history:'History',members:'Members area',teams:'Our teams',joinus:'Join us',fundraising:'Fundraising'};
 const a=k=>`<a href="${urlFor(k)}" class="${k==p?'on':''}" ${k==p?'aria-current="page"':''}>${labels[k]}</a>`;const links=['home','aboutus','history','members','teams','joinus'].map(a);
 links.push(isPH(CFG.booking)?'<span class="navsoon" aria-disabled="true" title="Book a Net - coming soon">Book a Net - coming soon</span>':`<a href="${safeHref(CFG.booking)}" target="_blank" rel="noopener noreferrer">Bookings ↗</a>`,a('fundraising'));
 links.push('<button type="button" class="nav-search" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span>Find a name</span></button>');$('#nav').innerHTML=links.join('')}
let initialRoute=true;

function enhancePageMedia(){
 document.querySelectorAll('#app img:not(.hero-logo):not(.hero-ball-grass),#sponsorList img').forEach(img=>{img.loading='lazy';img.decoding='async'});
 document.querySelectorAll('#app iframe').forEach(frame=>{frame.loading='lazy';if(!frame.referrerPolicy)frame.referrerPolicy='strict-origin-when-cross-origin'});
}
function route(){
 cleanupRoute();
 const k=pages[cur]?cur:'home';
 nav();
 pages[k]();
 enhancePageMedia();
 document.title=`${({home:'Home',aboutus:'About us',members:'Members area',teams:'Our teams',joinus:'Join us'})[k]||k[0].toUpperCase()+k.slice(1)} | Penshurst Park Cricket Club`;
 if(!HASH_MODE&&location.origin===SITE_ORIGIN){const pageUrl=SITE_ORIGIN+urlFor(k);document.querySelector('link[rel="canonical"]')?.setAttribute('href',pageUrl);document.querySelector('meta[property="og:url"]')?.setAttribute('content',pageUrl)}
 window.scrollTo(0,0);
 if(!initialRoute&&k!=='home'){
  const heading=document.querySelector('#app h1');
  if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}
  else $('#app').focus({preventScroll:true});
 }
 initialRoute=false;
}
const menuToggle=$('#menuToggle'),mainNav=$('#nav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'Close menu':'Menu';if(open){const firstLink=mainNav.querySelector('a');if(firstLink)firstLink.focus()}});
function closeMenu(){mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='Menu'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mainNav.classList.contains('open')){closeMenu();menuToggle.focus()}});
const mobileMenuQuery=window.matchMedia('(max-width:760px)');
function resetMenuForViewport(){if(!mobileMenuQuery.matches)closeMenu()}
if(mobileMenuQuery.addEventListener)mobileMenuQuery.addEventListener('change',resetMenuForViewport);else mobileMenuQuery.addListener(resetMenuForViewport);

function goTo(key){const was=cur;cur=key;closeMenu();const url=urlFor(key);if(HASH_MODE){if(key!==was){try{history.pushState({page:key},'',location.pathname+location.search)}catch(e){}}}else if(location.pathname!==url||location.hash){try{history.pushState(null,'',url)}catch(e){}}route()}
/* Links to site pages are handled here so the page changes without a reload and the address bar shows the clean URL. Modified clicks (new tab, etc.) and external links are left to the browser. */
document.addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented)return;
 if(a.classList.contains('skip-link')){e.preventDefault();$('#app').focus();return}
 if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
 if(HASH_MODE){const href=a.getAttribute('href')||'';const key=href.startsWith('#')?ROUTE_LOOKUP[href.slice(1).toLowerCase()]:null;if(key){e.preventDefault();goTo(key)}return}
 let u;try{u=new URL(a.href,location.href)}catch(x){return}
 if(u.origin!==location.origin||u.hash)return;
 const key=keyFromPath(u.pathname);if(!key)return;
 e.preventDefault();goTo(key)});
/* Back/Forward (and old #page links) re-render only when the page actually changes. */
function syncFromLocation(){if(HASH_MODE&&location.hash&&!legacyHashKey())return;const key=currentKey();const changed=key!==cur;cur=key;syncUrl();closeMenu();if(changed)route()}
addEventListener('popstate',syncFromLocation);addEventListener('hashchange',syncFromLocation);
function evLine(e){const photo=e.photo?`<div class="event-media"><img src="${safeAsset(e.photo)}" loading="lazy" decoding="async" alt="${esc(e.title)} event poster"></div>`:'';const linkedPhoto=e.url&&photo?`<a class="event-media-link" href="${safeHref(e.url,['https:','mailto:'])}" target="_blank" rel="noopener noreferrer" title="Open ${esc(e.title)} link">${photo}</a>`:photo;return `${linkedPhoto}<b>${esc(e.title)}</b><br><span class="mut">${fmt(e.date)} ${e.time||''}</span>${e.detail?`<br>${esc(e.detail).replace(/\n/g,'<br>')}`:''}${e.url?`<br><a class="btn" href="${safeHref(e.url,['https:','mailto:'])}" target="_blank" rel="noopener noreferrer" title="${esc(e.action||'Open event link')}">${esc(e.action||'Buy raffle tickets')} ↗</a>`:''}`}
function home(){const recentCutoff=recentEventCutoff();const recent=S.ev.filter(e=>e.date<today&&e.date>=recentCutoff).sort((a,b)=>b.date.localeCompare(a.date));
 const upcoming=S.ev.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,7);
 $('#app').innerHTML=`<section class="hero"><div class="txt"><div class="hero-heading"><h1 class="hero-title">Welcome to Penshurst Park Cricket Club</h1></div><div class="hero-marks"><img src="media/club/club-crest.webp" alt="" width="70" class="hero-logo"></div><img class="hero-ball-grass" src="media/club/red-cricket-ball-grass.webp" alt="Red cricket ball resting on short-cut grass"><img class="hero-ball-grass hero-ball-grass-pink" src="media/club/pink-cricket-ball-grass.webp" alt="Pink cricket ball resting on short-cut grass"></div></section>
 <div class="grid home-grid"><aside class="home-panel home-recent"><h2>Recent events</h2><div id="recentEventCycle"></div></aside>
 <section class="home-panel home-about"><p>One of England’s oldest cricket venues, Penshurst Park has hosted cricket since the early 18th century, with its first recorded match played here in 1724. More than 300 years later, cricket continues in the historic surroundings of Penshurst Place.</p><p>Today, Penshurst Park is a thriving village club with men’s, women’s and junior cricket for a wide range of ages and abilities. Our women’s section has grown from softball cricket to become 2026 Kent Women’s Cricket League Championship winners, while our expanding junior section is helping introduce a new generation to the game.</p>

 
</section>
 <aside class="home-panel home-upcoming"><h2>Upcoming events</h2><div id="upcomingEventCycle"></div></aside></div>`;initEventCycle('#recentEventCycle',recent,true);initEventCycle('#upcomingEventCycle',upcoming,false);requestAnimationFrame(refreshSeasonalHomeVisuals);}
// Rotates the event boards. The next event, including its picture, is made fully ready before the change starts, so the
// card never collapses or flashes. The white card stays put; only its contents fade, and its height glides to the new size.
function createAutoCycle({length,build,card}){
 let current=0,timer=null,stopped=false;
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function show(index){
  const next=(index+length)%length,body=build(next),img=body.querySelector('img');
  if(img){img.loading='eager';await Promise.race([img.decode().catch(()=>{}),wait(8000)])}
  if(stopped)return;
  const old=card.firstElementChild;
  old.classList.add('is-fading');await wait(400);
  if(stopped)return;
  const from=card.offsetHeight;
  body.classList.add('is-fading');card.replaceChildren(body);
  const to=card.offsetHeight;
  if(from!==to&&card.animate)card.animate([{height:`${from}px`,overflow:'hidden'},{height:`${to}px`,overflow:'hidden'}],{duration:350,easing:'ease'});
  void body.offsetWidth;body.classList.remove('is-fading');current=next;
 }
 async function run(){await show(current+1);if(!stopped)timer=setTimeout(run,11600)}
 registerRouteCleanup(()=>{stopped=true;clearTimeout(timer)});
 card.replaceChildren(build(current));
 if(length>1&&!reduceMotion)timer=setTimeout(run,11600);
}

function initEventCycle(selector,events,isRecent){
 const host=$(selector);if(!host)return;
 if(!events.length){host.innerHTML=isRecent?'<div class="photo" aria-hidden="true"></div><p class="mut">No recent events yet.</p>':'<p class="mut">No upcoming events at the moment.</p>';return}
 host.innerHTML='<div class="event-cycle-content"></div>';
 const content=host.querySelector('.event-cycle-content');
 content.innerHTML='<div class="card"></div>';
 const build=index=>{const body=document.createElement('div');body.className='event-cycle-body';body.innerHTML=evLine(events[index]);return body};
 createAutoCycle({length:events.length,build,card:content.firstElementChild});
}

function aboutus(){$('#app').innerHTML=`<h1 class="page-title">About us</h1><div class="grid location-grid"><section class="card about-contact" aria-labelledby="club-location-title"><h2 id="club-location-title">Address</h2><address>Penshurst Park Cricket Club<br>Penshurst Place, Penshurst<br>Tonbridge, Kent TN11 8DH</address><div class="about-location-actions"><a class="w3w-link" href="${safeHref(CFG.w3w)}" target="_blank" rel="noopener noreferrer" title="Open ///crisp.dates.daily in what3words"><span class="w3w-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5"/><path d="M9.1 6.6 6.2 17.4M13.6 6.6l-2.9 10.8M18.1 6.6l-2.9 10.8"/></svg></span><span>///crisp.dates.daily</span></a><a class="btn about-directions" href="${safeHref('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CFG.mapQ))}" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div><h2>Contact</h2><div class="about-contact-actions"><a class="phone-line phone-link" href="${safeHref('tel:'+CFG.phone.replace(/\s+/g,''),['tel:'])}" title="Call ${esc(CFG.phone)}"><span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.6 3.1 3.5 5 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 3.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2Z"/></svg></span><span>${esc(CFG.phone)}</span></a><a class="email-link" href="${safeHref('mailto:'+CFG.email,['mailto:'])}" title="Email ${esc(CFG.email)}"><span class="email-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l9 5.6 9-5.6V7H3Zm18 10V9.8l-8.47 5.27a1 1 0 0 1-1.06 0L3 9.8V17h18Z"/></svg></span><span>${esc(CFG.email)}</span></a></div><p><a class="btn" href="${safeHref('https://penshurstpark.play-cricket.com/Aboutus#collapseTwo')}" target="_blank" rel="noopener noreferrer" title="Open Penshurst Park CC club officials on Play-Cricket">Club officials ↗</a></p></section><iframe class="location-map" referrerpolicy="no-referrer" title="Map showing Penshurst Park Cricket Club at Penshurst Place" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(CFG.mapQ)}&output=embed"></iframe></div>`}
function wireHistoryZoom(dialog,onInteract){
 const img=dialog.querySelector('.history-dialog-viewport img');if(!img)return;
 const level=dialog.querySelector('.history-zoom-level'),minus=dialog.querySelector('.history-zoom-out'),plus=dialog.querySelector('.history-zoom-in'),reset=dialog.querySelector('.history-zoom-reset');
 let zoom=1;const apply=()=>{const zt=img.parentElement.classList.contains('pn-wrap')?img.parentElement:img;zt.style.width=`${zoom*100}%`;zt.style.maxWidth='none';level.value=`${Math.round(zoom*100)}%`;level.textContent=level.value;minus.disabled=zoom<=1;plus.disabled=zoom>=4};
 const setZoom=value=>{zoom=Math.max(1,Math.min(4,Math.round(value*4)/4));apply()};
 minus?.addEventListener('click',()=>{onInteract?.();setZoom(zoom-.25)});plus?.addEventListener('click',()=>{onInteract?.();setZoom(zoom+.25)});reset?.addEventListener('click',()=>{onInteract?.();setZoom(1)});
 const viewport=dialog.querySelector('.history-dialog-viewport');let pinchStart=0,pinchZoom=1;
 const distance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
 viewport?.addEventListener('touchstart',e=>{if(e.touches.length===2){onInteract?.();pinchStart=distance(e.touches);pinchZoom=zoom}},{passive:true});
 viewport?.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchStart>0){e.preventDefault();setZoom(pinchZoom*(distance(e.touches)/pinchStart))}},{passive:false});
 viewport?.addEventListener('touchend',e=>{if(e.touches.length<2)pinchStart=0},{passive:true});
 dialog.addEventListener('close',()=>{pinchStart=0;setZoom(1)});apply();
}
function historyZoomDialog({src='',alt='',closeLabel='Close enlarged image',dialogClass='history-scorebook-dialog history-image-dialog'}){
 return `<dialog class="${dialogClass}"><div class="history-dialog-tools" aria-label="Image zoom controls"><button type="button" class="history-zoom-out" aria-label="Zoom out">−</button><output class="history-zoom-level" aria-live="polite">100%</output><button type="button" class="history-zoom-in" aria-label="Zoom in">+</button><button type="button" class="history-zoom-reset">Reset</button></div><button type="button" class="history-scorebook-close" aria-label="${esc(closeLabel)}">Close</button><div class="history-dialog-viewport"><img${src?` src="${src}"`:''} alt="${esc(alt)}"></div></dialog>`;
}
function photoEntry(src){
 return (typeof PHOTO_NAMES!=='undefined'?PHOTO_NAMES:[]).find(x=>safeAsset(x.image)===src&&Array.isArray(x.pins)&&x.pins.length===x.names.length)||null;
}
// A named photograph: the picture with invisible hot spots on each face, and a white footer that lists the
// names roughly under where each person stands. Hovering (or tapping) a face lights up that person's name.
function namedPhoto(p,alt,{enlarge}={}){
 const fig=document.createElement('figure');fig.className='np';
 fig.innerHTML=`<div class="np-stage"><img src="${safeAsset(p.image)}" alt="${esc(alt)}" decoding="async">${p.names.map((n,i)=>`<button type="button" class="np-hot" data-i="${i}" aria-label="${esc(n)}"></button>`).join('')}${enlarge?'<button type="button" class="np-enlarge">Enlarge</button>':''}</div><figcaption class="np-foot np-flow" aria-label="Who is in the photograph">${p.names.map((n,i)=>`<button type="button" class="np-name" data-i="${i}">${esc(n)}</button>`).join('')}</figcaption>`;
 const stage=fig.querySelector('.np-stage'),img=stage.querySelector('img'),foot=fig.querySelector('.np-foot');
 const hots=[...stage.querySelectorAll('.np-hot')],names=[...foot.querySelectorAll('.np-name')];
 let pinned=-1,diameter=9;
 const placeSpot=()=>{stage.style.setProperty('--np-d',diameter+'%');hots.forEach((h,i)=>{h.style.left=p.pins[i][0]+'%';h.style.top=p.pins[i][1]+'%'})};
 const sizeSpot=()=>{
  if(!img.naturalWidth||p.pins.length<2){placeSpot();return}
  const ar=img.naturalHeight/img.naturalWidth,nn=p.pins.map((a,i)=>Math.min(...p.pins.map((b,j)=>i===j?99:Math.hypot(a[0]-b[0],(a[1]-b[1])*ar)))).sort((x,y)=>x-y);
  diameter=Math.max(4.5,Math.min(13,nn[Math.floor(nn.length/2)]*0.95));placeSpot();
 };
 const show=i=>{
  names.forEach((e,k)=>e.classList.toggle('on',k===i));
  hots.forEach((h,k)=>h.classList.toggle('on',k===i));
 };
 fig.addEventListener('pointerover',e=>{const t=e.target.closest('[data-i]');if(t&&e.pointerType!=='touch')show(+t.dataset.i)});
 fig.addEventListener('pointerout',e=>{const t=e.target.closest('[data-i]');if(t&&!t.contains(e.relatedTarget))show(pinned)});
 fig.addEventListener('focusin',e=>{const t=e.target.closest('[data-i]');if(t)show(+t.dataset.i)});
 fig.addEventListener('focusout',e=>{const t=e.target.closest('[data-i]');if(t&&!t.contains(e.relatedTarget))show(pinned)});
 fig.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;const i=+t.dataset.i;pinned=pinned===i?-1:i;show(pinned)});
 if(enlarge)fig.querySelector('.np-enlarge').addEventListener('click',e=>{e.stopPropagation();openNamedDialog(p,alt.replace(/ photograph$/,''))});
 // Footer layout: names sit under their faces, one line per row of people (back row first), staggered where they would overlap.
 const layout=()=>{
  const W=foot.clientWidth;if(!W||!p.pins.length)return;
  foot.classList.remove('np-flow');foot.classList.add('np-abs');
  const ys=p.pins.map((x,i)=>i).sort((a,b)=>p.pins[a][1]-p.pins[b][1]),rows=[];let cur=[ys[0]];
  for(let k=1;k<ys.length;k++){if(p.pins[ys[k]][1]-p.pins[ys[k-1]][1]>10){rows.push(cur);cur=[]}cur.push(ys[k])}
  rows.push(cur);
  const L=names[0].offsetHeight||18,gap=8;let y=6,ok=rows.length<=4;
  for(const row of rows){
   if(!ok)break;
   row.sort((a,b)=>p.pins[a][0]-p.pins[b][0]);
   const right=[-1e9,-1e9,-1e9,-1e9];let used=1;
   for(const i of row){
    const el=names[i],w=el.offsetWidth,want=Math.max(0,Math.min(W-w,p.pins[i][0]/100*W-w/2));
    let s=right.findIndex(r=>want>=r+gap);
    let left=want;
    if(s<0){s=right.indexOf(Math.min(...right));left=right[s]+gap}
    if(s>3||left+w>W+0.5){ok=false;break}
    el.style.left=left+'px';el.style.top=(y+s*L)+'px';right[s]=left+w;used=Math.max(used,s+1);
   }
   y+=used*L+10;
  }
  if(!ok){foot.classList.remove('np-abs');foot.classList.add('np-flow');names.forEach(e=>{e.style.left='';e.style.top=''});foot.style.height='';return}
  foot.style.height=(y-2)+'px';
 };
 img.addEventListener('load',sizeSpot);if(img.complete)sizeSpot();placeSpot();
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(layout).observe(foot);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
 requestAnimationFrame(layout);
 return fig;
}
// Old photographs with the names printed on them: hovering a face lights up that person's printed name,
// and a name found by search is marked on arrival. Works on the page picture (px, letterboxed) and in the zoomed view (% of the image).
function attachPrintedNames(host,img,p,sel0,pct){
 host.querySelectorAll('.pn-mark,.pn-tip,.pn-hot,.pn-lab').forEach(e=>e.remove());
 const mark=document.createElement('span'),tip=document.createElement('span');
 mark.className='pn-mark';tip.className='pn-tip';mark.hidden=tip.hidden=true;mark.setAttribute('aria-hidden','true');tip.setAttribute('aria-hidden','true');
 host.append(mark,tip);
 const hots=p.faces.map((f,i)=>{const h=document.createElement('span');h.className='pn-hot';h.dataset.i=i;h.setAttribute('aria-hidden','true');host.append(h);return h});
 const labs=p.marks.map((f,i)=>{const h=document.createElement('span');h.className='pn-lab';h.dataset.i=i;h.setAttribute('aria-hidden','true');host.append(h);return h});
 let sel=sel0,box=null;
 const U=pct?'%':'px';
 const geom=()=>{
  const nw=img.naturalWidth,nh=img.naturalHeight;if(!nw)return null;
  if(pct)return{w:100,h:100,ox:0,oy:0,ar:nh/nw};
  const bw=host.clientWidth,bh=host.clientHeight;if(!bw)return null;
  const sc=Math.min(bw/nw,bh/nh),w=nw*sc,h=nh*sc;return{w,h,ox:(bw-w)/2,oy:(bh-h)/2,ar:h/w};
 };
 const px=(pt,k)=>[box.ox+pt[0]/100*box.w,box.oy+pt[1]/100*box.h].map(v=>v+U);
 const place=()=>{
  box=geom();if(!box)return;
  const nn=p.faces.map((a,k)=>Math.min(...p.faces.map((b,l)=>k===l?99:Math.hypot((a[0]-b[0])*box.w/100,(a[1]-b[1])*box.h/100)))).sort((x,y)=>x-y);
  const m=nn[Math.floor(nn.length/2)]*0.9,d=pct?Math.max(2.5,Math.min(8,m)):Math.max(14,Math.min(64,m));
  hots.forEach((h,k)=>{const [l,t]=px(p.faces[k]);h.style.width=d+U;h.style.height=pct?'auto':d+'px';h.style.aspectRatio='1';h.style.left=l;h.style.top=t});
  labs.forEach((h,k)=>{
   const m=p.marks[k],gap=Math.min(15,...p.marks.map((o,l)=>l!==k&&Math.abs(o[1]-m[1])<3?Math.abs(o[0]-m[0])*0.95:99));
   const wp=Math.max(3,gap),[l,t]=px(m);
   h.style.left=l;h.style.top=t;h.style.width=pct?wp+'%':Math.max(20,box.w*wp/100)+'px';h.style.height=pct?'4.5%':Math.max(18,box.h*0.045)+'px';
  });
  show(sel);
 };
 const show=i=>{
  hots.forEach((h,k)=>h.classList.toggle('on',k===i));
  if(i<0||!box){mark.hidden=tip.hidden=true;return}
  mark.hidden=tip.hidden=false;
  const [ml,mt]=px(p.marks[i]);mark.style.left=ml;mark.style.top=mt;
  mark.style.width=pct?'15%':Math.max(56,box.w*0.15)+'px';mark.style.height=pct?'4.5%':Math.max(18,box.h*0.045)+'px';
  const [tl,tt]=px(p.faces[i]);tip.textContent=p.names[i];tip.style.left=tl;tip.style.top=tt;
 };
 // Touch screens have no hover: tapping near a face or a printed name selects it; tapping empty space still enlarges the photo.
 if(window.matchMedia('(hover:none)').matches){
  host.addEventListener('click',e=>{
   let best=-1,bd=26;
   [...hots,...labs].forEach((h,n)=>{
    const r=h.getBoundingClientRect(),i=n%hots.length,inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    const d=inside?0:Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));
    if(d<bd){bd=d;best=i}
   });
   if(best<0)return;
   e.stopPropagation();e.preventDefault();sel=sel===best?-1:best;show(sel);
  },true);
 }
 host.addEventListener('pointerover',e=>{const h=e.target.closest('.pn-hot,.pn-lab');if(h&&e.pointerType!=='touch')show(+h.dataset.i)});
 host.addEventListener('pointerout',e=>{const h=e.target.closest('.pn-hot,.pn-lab');if(h&&!h.contains(e.relatedTarget))show(sel)});
 if(img.complete)place();else img.addEventListener('load',place,{once:true});
 if(!pct&&typeof ResizeObserver!=='undefined')new ResizeObserver(place).observe(host);
 return name=>{sel=p.names.indexOf(name);show(sel)};
}
function enablePrintedNames(frame,src){
 frame._pnSelect=null;
 const p=src&&(typeof PHOTO_NAMES!=='undefined'?PHOTO_NAMES:[]).find(x=>safeAsset(x.image)===src);
 if(!p||!p.marks||!p.faces)return;
 const btn=frame.querySelector('.history-zoom-image'),img=btn&&btn.querySelector('img');if(!img)return;
 const selects=[attachPrintedNames(btn,img,p,-1,false)];
 const vp=frame.querySelector('.history-dialog-viewport'),zimg=vp&&vp.querySelector('img');
 if(zimg){
  const wrap=document.createElement('div');wrap.className='pn-wrap';wrap.style.width=zimg.style.width||'100%';zimg.style.width='';zimg.style.maxWidth='';
  zimg.replaceWith(wrap);wrap.append(zimg);selects.push(attachPrintedNames(wrap,zimg,p,-1,true));
 }
 frame._pnSelect=name=>selects.forEach(s=>s(name));
}
function showPrintedMark(src,name){const f=document.querySelector('#historyImageFrame');if(f&&f._pnSelect)f._pnSelect(name)}
function openNamedDialog(p,title){
 const d=document.createElement('dialog');d.className='np-dialog';
 d.innerHTML=`<div class="np-dialog-bar"><h2>${esc(title)}</h2><button type="button" class="np-close">Close</button></div>`;
 d.append(namedPhoto(p,`${title} photograph`));
 document.body.append(d);
 d.addEventListener('close',()=>d.remove());
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.querySelector('.np-close').addEventListener('click',()=>d.close());
 d.showModal();
 // Size the photo so the picture and the list of names under it both fit on screen without scrolling.
 const fig=d.querySelector('.np'),pic=fig.querySelector('img');
 const fit=()=>{
  const ar=pic.naturalHeight/pic.naturalWidth;if(!ar||!d.isConnected)return;
  const foot=fig.querySelector('.np-foot'),bar=d.querySelector('.np-dialog-bar').offsetHeight;
  const room=window.innerHeight*0.94-bar-(foot.offsetHeight||110)-4;
  const w=Math.max(160,Math.min(d.clientWidth,room/ar));
  fig.style.width=w+'px';fig.style.marginInline='auto';
 };
 // The names can wrap onto more lines as the photo narrows, so fit again when their height settles (capped so it can't loop).
 let passes=0;
 const refit=()=>{passes=0;fit();requestAnimationFrame(fit)};
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(passes++<6)fit()}).observe(fig.querySelector('.np-foot'));
 pic.addEventListener('load',refit);if(pic.complete)refit();
 window.addEventListener('resize',refit);d.addEventListener('close',()=>window.removeEventListener('resize',refit));
}
// On the History pages, a named photograph replaces the plain picture. Returns true when it did.
function setNamedPhoto(frame,src,alt){
 const host=frame.parentElement;
 host.querySelectorAll(':scope>.np').forEach(e=>e.remove());host.classList.remove('has-named');
 const p=src?photoEntry(src):null;if(!p)return false;
 frame.hidden=true;host.classList.add('has-named');frame.after(namedPhoto(p,alt,{enlarge:true}));return true;
}
function renderHistoryImageViewer(imageFrame,{src,alt,openLabel,onOpen}){
 imageFrame.innerHTML=`<button type="button" class="history-zoom-image" aria-label="${esc(openLabel)}"><img src="${src}" alt="${esc(alt)}"></button>${historyZoomDialog({src,alt})}`;
 const open=imageFrame.querySelector('.history-zoom-image'),dialog=imageFrame.querySelector('.history-image-dialog'),close=dialog.querySelector('.history-scorebook-close');
 wireHistoryZoom(dialog,onOpen);
 open.addEventListener('click',()=>{onOpen?.();dialog.showModal()});
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
function historyPage(){
 $('#app').innerHTML=`<h1 class="page-title">History</h1><div class="history-toolbar"><div class="history-tabs" role="tablist" aria-label="History sections"><button type="button" role="tab" id="clubHistoryTab" aria-controls="clubHistoryPanel" aria-selected="true">Club history</button><button type="button" role="tab" id="teamHistoryTab" aria-controls="teamHistoryPanel" aria-selected="false" tabindex="-1">Team history</button><button type="button" role="tab" id="eventsHistoryTab" aria-controls="eventsHistoryPanel" aria-selected="false" tabindex="-1">Events history</button><button type="button" role="tab" id="honoursHistoryTab" aria-controls="honoursHistoryPanel" aria-selected="false" tabindex="-1">Honours Board</button></div><div class="history-toolbar-controls" aria-label="History entry controls"><span class="history-autoplay-slot"></span><button class="history-step history-toolbar-prev" type="button"><span class="history-arrow" aria-hidden="true">&#8593;</span><span class="history-step-label">Previous</span></button><output class="history-position history-toolbar-position" aria-live="polite">1 of 1</output><button class="history-step history-toolbar-next" type="button"><span class="history-step-label">Next</span><span class="history-arrow" aria-hidden="true">&#8595;</span></button></div></div><section id="clubHistoryPanel" role="tabpanel" aria-labelledby="clubHistoryTab"></section><section id="teamHistoryPanel" role="tabpanel" aria-labelledby="teamHistoryTab" hidden></section><section id="eventsHistoryPanel" role="tabpanel" aria-labelledby="eventsHistoryTab" hidden></section><section id="honoursHistoryPanel" role="tabpanel" aria-labelledby="honoursHistoryTab" hidden></section>`;
 const tabs=[...document.querySelectorAll('.history-tabs [role="tab"]')],clubPanel=$('#clubHistoryPanel'),teamPanel=$('#teamHistoryPanel'),eventsPanel=$('#eventsHistoryPanel'),honoursPanel=$('#honoursHistoryPanel');
  const autoplaySlot=$('.history-autoplay-slot'),toolbarPrevious=$('.history-toolbar-prev'),toolbarNext=$('.history-toolbar-next'),toolbarPosition=$('.history-toolbar-position');
  let toolbarAuto=null;
  if(autoplaySlot){autoplaySlot.outerHTML='<button class="history-step history-toolbar-autoplay" type="button" aria-pressed="true">Pause</button>';toolbarAuto=$('.history-toolbar-autoplay')}
  let activeHistoryControls=null;
  const historyControls=new Map();
  function setHistoryToolbar(state){activeHistoryControls=state;toolbarPrevious.disabled=state.current===0;toolbarNext.disabled=state.current===state.length-1;toolbarPosition.value=state.length?`${state.current+1} of ${state.length}`:'0 of 0';toolbarPosition.textContent=toolbarPosition.value;const playing=state.isAutoPlaying?.()??false;if(toolbarAuto){toolbarAuto.textContent=playing?'Pause':'Play';toolbarAuto.setAttribute('aria-pressed',String(playing));toolbarAuto.disabled=state.length<2||state.autoAvailable===false}}
  toolbarAuto?.addEventListener('click',()=>{if(!activeHistoryControls)return;if(activeHistoryControls.isAutoPlaying?.())activeHistoryControls.stopAuto?.();else activeHistoryControls.startAuto?.();setHistoryToolbar(activeHistoryControls)});
  toolbarPrevious.addEventListener('click',()=>{if(activeHistoryControls){activeHistoryControls.stopAuto?.();activeHistoryControls.select(activeHistoryControls.current-1,{focus:true})}});
  toolbarNext.addEventListener('click',()=>{if(activeHistoryControls){activeHistoryControls.stopAuto?.();activeHistoryControls.select(activeHistoryControls.current+1,{focus:true})}});
 function selectTab(tab,focus=true){
  tabs.forEach(button=>{const active=button===tab;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1});
  const panel=tab.id==='clubHistoryTab'?clubPanel:tab.id==='teamHistoryTab'?teamPanel:tab.id==='eventsHistoryTab'?eventsPanel:honoursPanel;
  [clubPanel,teamPanel,eventsPanel,honoursPanel].forEach(item=>item.hidden=item!==panel);
  if(focus)tab.focus();
  if(panel===clubPanel)renderClubHistory();else if(panel===teamPanel)renderTeamHistory();else if(panel===eventsPanel)renderEventsHistory();else renderHonoursBoard();
  document.querySelector('.history-toolbar-controls').style.display=panel===honoursPanel?'none':'';
  const controls=historyControls.get(panel);
  if(controls){setHistoryToolbar(controls);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!panel.hidden)controls.revealCurrent?.()}))}
 }
 tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(tab,false));tab.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectTab(tabs[next])})});
 function historyGroupsHtml(items,keyOf,labelOf,entryOf,noun,prefix){
  const keys=[];items.forEach(x=>{const k=keyOf(x);if(!keys.includes(k))keys.push(k)});
  const groups=items.map(x=>keys.indexOf(keyOf(x)));
  const html=keys.map((k,g)=>{const n=groups.filter(v=>v===g).length;return `<section class="history-group" data-group="${g}"><h3 class="history-group-title"><button class="history-group-head" type="button" aria-expanded="false" aria-controls="${prefix}-${g}"><span>${esc(labelOf(k))}</span> <em>${n} ${n===1?noun:noun+'s'}</em></button></h3><div class="history-group-body" id="${prefix}-${g}" hidden>${items.map((x,i)=>groups[i]===g?entryOf(x,i):'').join('')}</div></section>`}).join('');
  return {html,groups};
 }
 function bindHistoryListNavigation({items,buttons,list,panel,onSelect,ignoreClickSelector,groups,jump}){
  let jumpSync=()=>{};
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const mobileHistory=window.matchMedia('(max-width:760px)').matches;let current=0,timer=null,autoStopped=reduceMotion||mobileHistory;
  const syncToolbar=()=>{const controls=historyControls.get(panel);if(!panel.hidden&&controls)setHistoryToolbar(controls)};
  const stopAuto=()=>{autoStopped=true;clearTimeout(timer);syncToolbar()};
  const restart=()=>{clearTimeout(timer);if(!autoStopped&&items.length>1&&!reduceMotion)timer=setTimeout(()=>{select(current<items.length-1?current+1:0);restart()},7000)};
  const startAuto=()=>{if(reduceMotion||items.length<2)return;autoStopped=false;select(current<items.length-1?current+1:0);restart();syncToolbar()};
  const isAutoPlaying=()=>!autoStopped&&!reduceMotion&&items.length>1;
  const scrollCurrentToTop=()=>{const active=buttons[current];if(!active)return;let top=active.offsetTop;if(groups){const box=list.querySelector(`.history-group[data-group="${groups[current]}"]`),lr=list.getBoundingClientRect(),rel=el=>el.getBoundingClientRect().top-lr.top+list.scrollTop-8;top=box&&box.offsetHeight<=list.clientHeight?rel(box):rel(active)}list.scrollTo({top:Math.max(0,top),behavior:reduceMotion?'auto':'smooth'})};
   const openGroup=g=>{if(!groups)return;list.querySelectorAll('.history-group').forEach(box=>{const on=Number(box.dataset.group)===g;box.classList.toggle('is-open',on);box.querySelector('.history-group-head').setAttribute('aria-expanded',String(on));box.querySelector('.history-group-body').hidden=!on})};
  const revealCurrent=scrollCurrentToTop;
    const historyViewport=window.matchMedia('(max-width:760px)');
    const syncHistoryViewport=()=>requestAnimationFrame(()=>{if(!panel.hidden)scrollCurrentToTop()});
    if(historyViewport.addEventListener)historyViewport.addEventListener('change',syncHistoryViewport);else historyViewport.addListener(syncHistoryViewport);
    registerRouteCleanup(()=>{if(historyViewport.removeEventListener)historyViewport.removeEventListener('change',syncHistoryViewport);else historyViewport.removeListener(syncHistoryViewport)});
  function select(index,{focus=false,scroll=true,user=false}={}){if(user)stopAuto();current=Math.max(0,Math.min(items.length-1,index));jumpSync();if(groups)openGroup(groups[current]);buttons.forEach((button,i)=>{const active=i===current;button.classList.toggle('is-active',active);if(groups)button.setAttribute('aria-current',active?'true':'false');else button.setAttribute('aria-selected',String(active));button.tabIndex=groups?0:(active?0:-1)});if(!panel.hidden){const controls=historyControls.get(panel);if(controls)setHistoryToolbar(controls)}onSelect(items[current],stopAuto);const active=buttons[current];if(scroll)scrollCurrentToTop();if(focus)active.focus({preventScroll:true})}
  buttons.forEach((button,i)=>button.addEventListener('click',e=>{if(ignoreClickSelector&&e.target.closest(ignoreClickSelector))return;select(i,{user:true})}));
  if(groups)list.querySelectorAll('.history-group-head').forEach(head=>head.addEventListener('click',()=>{const box=head.closest('.history-group'),g=Number(box.dataset.group);if(head.getAttribute('aria-expanded')==='true'){box.classList.remove('is-open');head.setAttribute('aria-expanded','false');box.querySelector('.history-group-body').hidden=true;stopAuto()}else select(groups.indexOf(g),{user:true})}));
   list.addEventListener('keydown',e=>{const keys=['ArrowDown','ArrowUp','Home','End'];if(!keys.includes(e.key)||e.target.closest('.history-group-head'))return;e.preventDefault();const target=e.key==='Home'?0:e.key==='End'?items.length-1:current+(e.key==='ArrowDown'?1:-1);select(target,{focus:true,user:true})});
  // Phones hide the list, so a drop-down lets people jump straight to a season, year or entry.
  if(jump&&jump.options.length>1){
   const visual=panel.querySelector('.history-visual'),caption=visual&&visual.querySelector('.history-selected-caption');
   if(visual&&caption){
    const wrap=document.createElement('div');wrap.className='history-caption-jump';
    caption.before(wrap);wrap.append(caption);
    const sel=document.createElement('select');sel.className='history-jump-select';sel.setAttribute('aria-label',jump.label);
    sel.innerHTML=jump.options.map(([t,i])=>`<option value="${i}">${esc(t)}</option>`).join('');
    const hint=document.createElement('span');hint.className='history-jump-hint';hint.setAttribute('aria-hidden','true');hint.textContent=`Tap to choose another ${jump.label.replace(/^Jump to an? /,'')} \u25BE`;
    wrap.append(sel,hint);
    sel.addEventListener('change',()=>select(Number(sel.value),{user:true,scroll:false}));
    jumpSync=()=>{let v=jump.options[0][1];jump.options.forEach(o=>{if(o[1]<=current)v=o[1]});sel.value=String(v)};
   }
  }
  registerRouteCleanup(()=>clearTimeout(timer));select(0,{scroll:false});restart();const controls={select,stopAuto,startAuto,isAutoPlaying,revealCurrent,autoAvailable:!reduceMotion,get current(){return current},length:items.length};historyControls.set(panel,controls);return controls;
 }

 function renderHonoursBoard(){
  if(honoursPanel.dataset.ready)return;honoursPanel.dataset.ready='true';
  const boardState=new Map(),stateOf=title=>{if(!boardState.has(title))boardState.set(title,{open:new Set(),newest:false});return boardState.get(title)};
  const figures=a=>{const m=/^(\d+)\/(\d+|\?)$/.exec(a||'');return{w:m?+m[1]:0,r:m&&m[2]!=='?'?+m[2]:Infinity}};
  const isJunior=e=>/\(junior\)/i.test(e.name),bestFirst=metric=>(a,b)=>{if(isJunior(a)!==isJunior(b))return isJunior(a)?1:-1;if(metric==='score')return parseInt(b.achievement,10)-parseInt(a.achievement,10);const x=figures(a.achievement),y=figures(b.achievement);return y.w-x.w||(x.r===y.r?0:x.r<y.r?-1:1)};
  let query='',queryText='';
  const norm=t=>String(t||'').toLowerCase().replace(/[.,'\u2019()]/g,' ').replace(/\s+/g,' ').trim();
  const matches=e=>!query||norm(`${e.name} ${e.title||''}`).includes(query);
  const boardsShown=()=>query?HONOURS_BOARD.filter(b=>b.entries.some(matches)):HONOURS_BOARD;
  const moreLabel=(year,open)=>`${open?'Hide':'Show'} the other performances in ${year}`;
  const groupedMarkup=board=>{
   const st=stateOf(board.title),bd=esc(board.title),batting=board.metric==='score';
   const map=new Map(),hits=board.entries.filter(matches);hits.forEach(e=>{if(!map.has(e.year))map.set(e.year,[]);map.get(e.year).push(e)});
   let years=[...map].map(([year,list])=>({year,list:list.slice().sort(bestFirst(board.metric))})).sort((a,b)=>parseInt(a.year,10)-parseInt(b.year,10));if(st.newest)years.reverse();
   const rows=years.map(g=>{const best=g.list[0],rest=g.list.slice(1),open=!!query||st.open.has(g.year);
    const more=rest.length&&!query?`<button type="button" class="honours-more" data-board="${bd}" data-year="${esc(g.year)}" aria-expanded="${open}" aria-label="${moreLabel(g.year,open)}"><span aria-hidden="true">${open?'\u2212':'+'}</span></button>`:'<span></span>';
    return `<li class="honours-year-best"><span>${esc(g.year)}</span>${board.noValue?'':`<span>${esc(best.achievement)}</span>`}<strong>${esc(best.name)}</strong>${more}</li>`+rest.map(e=>`<li class="honours-extra" data-year="${esc(g.year)}"${open?'':' hidden'}><span><span class="sr-only">${esc(g.year)}</span></span>${board.noValue?'':`<span>${esc(e.achievement)}</span>`}<strong>${esc(e.name)}</strong><span></span></li>`).join('')}).join('');
   return `<article class="honours-board honours-performance honours-grouped${board.noValue?' honours-no-value':''}"><h2>${esc(board.title)}</h2><div class="honours-board-rule" aria-hidden="true"></div><div class="honours-tools">${board.noValue||query?'':`<button type="button" data-board="${bd}" data-act="all">Expand all</button><button type="button" data-board="${bd}" data-act="none">Collapse all</button>`}<button type="button" data-board="${bd}" data-act="sort" aria-pressed="${st.newest}">Newest first</button></div><p class="honours-count">${query?esc(`${hits.length} ${hits.length===1?'entry':'entries'} for \u201c${queryText}\u201d.`):esc(board.note||'Best of each year shown. Press + for the rest.')}</p><div class="honours-board-head" aria-hidden="true"><span>Year</span>${board.noValue?'':`<span>${esc(board.valueLabel||(batting?'Score':'Figures'))}</span>`}<span>Name</span><span></span></div><div class="honours-scroll" tabindex="0" role="region" aria-label="${esc(board.title)} by year"><ol>${rows}</ol></div></article>`};
  const fieldOrder=(a,b)=>b.total-a.total||(isJunior(a)!==isJunior(b)?(isJunior(a)?1:-1):0)||b.ct-a.ct;
  const surname=e=>e.name.replace(/\(junior\)/i,'').trim().split(/\s+/).pop();
  const baseName=n=>String(n||'').replace(/\s*\(junior\)\s*/i,' ').trim();
  const PAGE=25,span=(a,b)=>a===b?String(a):`${a}\u2013${b}`;
  const rankMap=board=>{if(!board.ranks){const all=board.entries.slice().sort(fieldOrder),m=new Map();all.forEach((e,i)=>m.set(e,i&&all[i-1].total===e.total?m.get(all[i-1]):i+1));board.ranks=m;board.shared=new Set([...m.values()].filter((r,i,a)=>a.indexOf(r)!==i))}return board.ranks};
  const playerTotals=board=>{if(!board.players){const m=new Map();board.entries.forEach(e=>{const base=baseName(e.name),k=norm(base);if(!m.has(k))m.set(k,{name:base,juniorOnly:true,years:new Set(),ct:0,x:0,total:0});const p=m.get(k);p.years.add(e.year);p.ct+=e.ct;p.x+=e.x;p.total+=e.total;if(!isJunior(e))p.juniorOnly=false});
    const list=[...m.values()].map(p=>({name:p.juniorOnly?`${p.name} (Junior)`:p.name,key:norm(p.name),seasons:p.years.size,first:Math.min(...[...p.years].map(y=>parseInt(y,10))),last:Math.max(...[...p.years].map(y=>parseInt(y,10))),ct:p.ct,x:p.x,total:p.total}));
    const order=(a,b)=>b.total-a.total||b.ct-a.ct||surname(a).localeCompare(surname(b));list.sort(order);const r=new Map();list.forEach((p,i)=>r.set(p,i&&list[i-1].total===p.total?r.get(list[i-1]):i+1));board.players=list;board.playerRanks=r;board.playerShared=new Set([...r.values()].filter((v,i,a)=>a.indexOf(v)!==i));board.playerOrder=order;board.byKey=new Map(list.map(p=>[p.key,p]))}return board.players};
  const boardYears=board=>board.years||(board.years=[...new Set(board.entries.map(e=>e.year))].sort((a,b)=>parseInt(b,10)-parseInt(a,10)));
  const rankCell=(r,eq)=>`<span class="honours-rank"${eq?` aria-label="Joint ${r}"`:''}>${eq?'=':''}${r}</span>`;
  const playerName=(name,extra='')=>`<strong><button type="button" class="honours-player" data-player="${esc(baseName(name))}"><span class="honours-name">${esc(name)}</span>${extra}<span class="sr-only"> (open player record)</span></button></strong>`;
  const sortHead=(board,cols,key,dir,scope)=>'<span class="honours-rank-head" aria-label="Rank">#</span>'+cols.map(([k,label,short])=>{const on=k===key,sort=on?(dir==='asc'?'ascending':'descending'):'none';return `<button type="button" class="honours-sort${on?' is-sorted':''}" data-board="${esc(board.title)}" data-scope="${scope}" data-sort="${k}" aria-sort="${sort}" aria-label="Sort by ${label}${on?`, now ${sort}`:''}">${k==='seasons'?'<span class="hs-long">Seasons</span><span class="hs-short">Seas</span>':esc(short||label)}${on?`<span aria-hidden="true">${dir==='asc'?'\u25b2':'\u25bc'}</span>`:''}</button>`}).join('');
  const sorter=(key,dir,rankOf,tie)=>{const sign=dir==='asc'?1:-1,byRank=(a,b)=>rankOf(a)-rankOf(b)||tie(a,b);return key==='name'?(a,b)=>sign*(surname(a).localeCompare(surname(b))||a.name.localeCompare(b.name))||byRank(a,b):key==='total'?(a,b)=>dir==='asc'?byRank(b,a):byRank(a,b):key==='year'?(a,b)=>sign*(parseInt(a.year,10)-parseInt(b.year,10))||byRank(a,b):(a,b)=>sign*(a[key]-b[key])||byRank(a,b)};
  const keyState=(st,scope,def)=>{const k=st[scope+'Key']||def;return [k,st[scope+'Dir']||(k==='name'?'asc':'desc')]};
  const limitOf=(st,view)=>(st.limits||(st.limits={}))[view]||PAGE;
  const moreButton=(board,view,shown,total)=>shown<total?`<div class="honours-showmore-wrap"><button type="button" class="honours-showmore" data-board="${esc(board.title)}" data-act="more" data-view="${view}">Show ${Math.min(PAGE,total-shown)} more <span>(${total-shown} not shown)</span></button></div>`:'';
  const fieldTools=(board,view,st)=>{const bd=esc(board.title),tab=(v,l)=>`<button type="button" data-board="${bd}" data-act="view" data-view="${v}" aria-pressed="${view===v}">${l}</button>`;
   return `<div class="honours-tools">${tab('totals','Club totals')}${tab('seasons','Best seasons')}<label class="honours-season-pick${view==='year'?' is-on':''}"><span class="sr-only">Show one season</span><select data-board="${bd}" data-act="year">${view==='year'?'':'<option value="" selected>Season\u2026</option>'}${boardYears(board).map(y=>`<option value="${esc(y)}"${view==='year'&&st.year===y?' selected':''}>${esc(y)}</option>`).join('')}</select></label></div>`};
  const fieldArticle=(board,cls,tools,note,head,body,label)=>`<article class="honours-board honours-performance honours-grouped honours-fielding ${cls}"><h2>${esc(board.title)}</h2><div class="honours-board-rule" aria-hidden="true"></div>${tools}<p class="honours-count">${esc(note)}</p><div class="honours-board-head">${head}</div><div class="honours-scroll" tabindex="0" role="region" aria-label="${esc(label)}">${body}</div></article>`;
  const totalsMarkup=board=>{
   const st=stateOf(board.title),all=playerTotals(board),ranks=board.playerRanks,hits=all.filter(matches),[key,dir]=keyState(st,'t','total');
   const list=hits.slice().sort(sorter(key,dir,p=>ranks.get(p),board.playerOrder)),lim=limitOf(st,'totals'),shown=list.slice(0,lim);
   const rows=shown.map(p=>{const r=ranks.get(p);return `<li>${rankCell(r,board.playerShared.has(r))}${playerName(p.name,`<small class="honours-title">${esc(span(p.first,p.last))}</small>`)}<span>${p.seasons}</span><span>${p.ct}</span><span>${p.x}</span><span class="honours-total">${p.total}</span></li>`}).join('');
   const head=sortHead(board,[['name','Name'],['seasons','Seasons','Seas'],['ct','Catches','Ct'],['x',board.second[0],board.second[1]],['total','Total','Tot']],key,dir,'t');
   const note=query?`${hits.length} ${hits.length===1?'player':'players'} for \u201c${queryText}\u201d.`:`${all.length} players, every season added up. Tap a name for their full record.`;
   return fieldArticle(board,'honours-totals',fieldTools(board,'totals',st),note,head,`<ol>${rows}</ol>${moreButton(board,'totals',shown.length,list.length)}`,`${board.title} club totals`)};
  const seasonsMarkup=board=>{
   const st=stateOf(board.title),ranks=rankMap(board),honour=e=>e.total>=board.min,pool=query?board.entries.filter(matches):st.allSeasons?board.entries:board.entries.filter(honour),[key,dir]=keyState(st,'s','total');
   const list=pool.slice().sort(sorter(key,dir,e=>ranks.get(e),fieldOrder)),lim=limitOf(st,'seasons'),shown=list.slice(0,lim);
   const rows=shown.map(e=>{const r=ranks.get(e);return `<li>${rankCell(r,board.shared.has(r))}<span>${esc(e.year)}</span>${playerName(e.name)}<span>${e.ct}</span><span>${e.x}</span><span class="honours-total">${e.total}</span></li>`}).join('');
   const head=sortHead(board,[['year','Year'],['name','Name'],['ct','Catches','Ct'],['x',board.second[0],board.second[1]],['total','Total','Tot']],key,dir,'s');
   const note=query?`${list.length} ${list.length===1?'season':'seasons'} for \u201c${queryText}\u201d. # is the all-time rank.`:st.allSeasons?`All ${list.length} seasons, ranked by total.`:`The ${list.length} seasons with ${board.min} or more, ranked by total.`;
   const tools=fieldTools(board,'seasons',st).replace(/<\/div>$/,query?'</div>':`</div><div class="honours-tools honours-subtools"><button type="button" data-board="${esc(board.title)}" data-act="allseasons" aria-pressed="${!!st.allSeasons}">Include every season</button></div>`);
   return fieldArticle(board,'honours-ranked',tools,note,head,`<ol>${rows}</ol>${moreButton(board,'seasons',shown.length,list.length)}`,`${board.title} best seasons`)};
  const yearMarkup=board=>{
   const st=stateOf(board.title),season=board.entries.filter(e=>e.year===st.year),order=season.slice().sort(fieldOrder),rk=new Map();order.forEach((e,i)=>rk.set(e,i&&order[i-1].total===e.total?rk.get(order[i-1]):i+1));
   const shared=new Set([...rk.values()].filter((v,i,a)=>a.indexOf(v)!==i)),hits=season.filter(matches),[key,dir]=keyState(st,'y','total'),list=hits.slice().sort(sorter(key,dir,e=>rk.get(e),fieldOrder));
   const rows=list.map(e=>{const r=rk.get(e);return `<li>${rankCell(r,shared.has(r))}${playerName(e.name)}<span>${e.ct}</span><span>${e.x}</span><span class="honours-total">${e.total}</span></li>`}).join('');
   const head=sortHead(board,[['name','Name'],['ct','Catches','Ct'],['x',board.second[0],board.second[1]],['total','Total','Tot']],key,dir,'y');
   const sum=k=>season.reduce((a,e)=>a+e[k],0);
   const note=query?`${hits.length} of ${season.length} in ${st.year} for \u201c${queryText}\u201d.`:`${st.year}: ${season.length} ${season.length===1?'player':'players'}, ${sum('ct')} ${sum('ct')===1?'catch':'catches'} and ${sum('x')} ${board.second[0].toLowerCase().replace(/s$/,sum('x')===1?'':'s')}.`;
   return fieldArticle(board,'honours-season',fieldTools(board,'year',st),note,head,list.length?`<ol>${rows}</ol>`:`<p class="honours-empty">No match in ${esc(st.year)}.</p>`,`${board.title} ${st.year}`)};
  const fieldingMarkup=board=>{const v=stateOf(board.title).view||'totals';return v==='year'&&stateOf(board.title).year?yearMarkup(board):v==='seasons'?seasonsMarkup(board):totalsMarkup(board)};
  const boardMarkup=board=>{if(board.kind==='fielding')return fieldingMarkup(board);if(board.grouped)return groupedMarkup(board);const performance=board.kind==='performance';return `<article class="honours-board${performance?' honours-performance':''}"><h2>${esc(board.title)}</h2><div class="honours-board-rule" aria-hidden="true"></div><div class="honours-board-head" aria-hidden="true">${performance?'<span>Year</span><span>Figures</span><span>Name</span>':'<span>From</span><span>To</span><span>Name</span>'}</div>${board.entries.length?`<ol>${board.entries.filter(matches).map(entry=>performance?`<li><span>${esc(entry.year)}</span><span>${esc(entry.achievement)}</span><strong>${esc(entry.name)}</strong></li>`:`<li><span>${esc(entry.from)}</span><span>${esc(entry.to)}</span><strong><span class="honours-name">${esc(entry.name)}</span>${entry.title?`<small class="honours-title">${esc(entry.title)}</small>`:''}</strong></li>`).join('')}</ol>`:`<p class="honours-empty">Entries to be added</p>`}</article>`};
  honoursPanel.innerHTML=`<div class="honours-search"><div class="honours-search-row"><label for="honoursFilter">Find a name<span class="honours-search-more"> on the honours boards</span></label><div class="honours-search-field"><input id="honoursFilter" type="search" placeholder="Surname, e.g. Duke" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="honours-search-clear" aria-label="Clear the name search" hidden>&#10005;</button></div></div><p class="honours-search-result" aria-live="polite"></p></div><section class="honours-carousel" aria-label="Club honours boards"><div class="honours-carousel-bar"><button type="button" class="honours-nav honours-prev" aria-label="Show previous honours boards">&#8592; Previous</button><output class="honours-position" aria-live="polite"></output><button type="button" class="honours-nav honours-next" aria-label="Show next honours boards">Next &#8594;</button></div><div class="honours-board-window"><div class="honours-board-pair"></div></div></section>`;
  const pair=honoursPanel.querySelector('.honours-board-pair'),prev=honoursPanel.querySelector('.honours-prev'),next=honoursPanel.querySelector('.honours-next'),position=honoursPanel.querySelector('.honours-position');
  let first=0;
  const filterBox=honoursPanel.querySelector('#honoursFilter'),clearBtn=honoursPanel.querySelector('.honours-search-clear'),result=honoursPanel.querySelector('.honours-search-result');
  const ONE_BOARD='(max-width:1020px)',visibleCount=()=>window.matchMedia(ONE_BOARD).matches?1:Math.min(2,HONOURS_BOARD.length);
  function show(index){const list=boardsShown(),count=Math.min(visibleCount(),Math.max(1,list.length)),max=Math.max(0,list.length-count);first=Math.max(0,Math.min(max,index));pair.innerHTML=list.slice(first,first+count).map(boardMarkup).join('');prev.disabled=first===0;next.disabled=first===max;position.value=list.length?(count===1?`${first+1} of ${list.length}`:`${first+1}-${Math.min(first+count,list.length)} of ${list.length}`):'0 of 0';position.textContent=position.value}
  function describe(){result.textContent=query&&!boardsShown().length?`No honours board entries for \u201c${queryText}\u201d.`:''}
  function setQuery(text){queryText=String(text||'').trim();query=norm(queryText);boardState.forEach(st=>{st.limits={}});clearBtn.hidden=!queryText;describe();show(0)}
  let typing;filterBox.addEventListener('input',()=>{clearTimeout(typing);typing=setTimeout(()=>setQuery(filterBox.value),150)});
  filterBox.addEventListener('keydown',e=>{if(e.key==='Escape'&&filterBox.value){e.preventDefault();filterBox.value='';setQuery('')}});
  clearBtn.addEventListener('click',()=>{filterBox.value='';setQuery('');filterBox.focus()});
  prev.addEventListener('click',()=>show(first-visibleCount()));next.addEventListener('click',()=>show(first+visibleCount()));
  pair.addEventListener('click',e=>{const pb=e.target.closest('button[data-player]');if(pb){openPlayer(pb.dataset.player,pb);return}
   const b=e.target.closest('button[data-year],button[data-act],button[data-sort]');if(!b)return;
   const board=HONOURS_BOARD.find(item=>item.title===b.dataset.board);if(!board)return;const st=stateOf(board.title);
   if(b.dataset.year){const y=b.dataset.year,open=!st.open.has(y);if(open)st.open.add(y);else st.open.delete(y);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',moreLabel(y,open));b.firstElementChild.textContent=open?'\u2212':'+';b.closest('.honours-board').querySelectorAll('li.honours-extra').forEach(li=>{if(li.dataset.year===y)li.hidden=!open});return}
   if(b.dataset.sort){const k=b.dataset.sort,t=b.dataset.scope||'',K=t?t+'Key':'sortKey',D=t?t+'Dir':'dir',cur=st[K]||(board.kind==='fielding'?'total':'year');if(k===cur)st[D]=(st[D]||(k==='name'?'asc':'desc'))==='asc'?'desc':'asc';else{st[K]=k;st[D]=k==='name'?'asc':'desc'}if(st.limits)st.limits={};show(first);const again=[...pair.querySelectorAll('button[data-sort]')].find(x=>x.dataset.sort===k&&x.dataset.board===board.title);if(again)again.focus();return}
   const act=b.dataset.act,tops=[...pair.querySelectorAll('.honours-scroll')].map(box=>box.scrollTop);let focusRow=-1;
   if(act==='view'){st.view=b.dataset.view;st.limits={}}
   else if(act==='more'){const v=b.dataset.view,lim=st.limits||(st.limits={});focusRow=lim[v]||PAGE;lim[v]=(lim[v]||PAGE)+PAGE}
   else if(act==='allseasons'){st.allSeasons=!st.allSeasons;st.limits={}}
   else if(act==='all')board.entries.forEach(en=>st.open.add(en.year));else if(act==='none')st.open.clear();else st.newest=!st.newest;
   show(first);if(act==='more'||act==='all'||act==='none')pair.querySelectorAll('.honours-scroll').forEach((box,i)=>{box.scrollTop=tops[i]||0});
   const art=[...pair.querySelectorAll('.honours-board')].find(a=>a.querySelector('h2').textContent===board.title);
   if(act==='more'&&art){const row=art.querySelectorAll('.honours-scroll li')[focusRow],btn=row&&row.querySelector('button[data-player]');if(btn)btn.focus({preventScroll:false});return}
   const again=[...pair.querySelectorAll('button[data-act]')].find(x=>x.dataset.act===act&&x.dataset.board===board.title&&(x.dataset.view||'')===(b.dataset.view||''));if(again)again.focus()});
  pair.addEventListener('change',e=>{const sel=e.target.closest('select[data-act="year"]');if(!sel||!sel.value)return;const board=HONOURS_BOARD.find(item=>item.title===sel.dataset.board);if(!board)return;const st=stateOf(board.title);st.view='year';st.year=sel.value;show(first);const again=[...pair.querySelectorAll('select[data-act="year"]')].find(x=>x.dataset.board===board.title);if(again)again.focus()});
  const playerDialog=document.createElement('dialog');playerDialog.className='player-dialog';playerDialog.setAttribute('aria-labelledby','playerDialogTitle');
  playerDialog.innerHTML='<div class="pd-head"><h2 id="playerDialogTitle"></h2><button type="button" class="pd-close" aria-label="Close player record">\u00d7</button></div><div class="pd-body" tabindex="0" role="region" aria-label="Player record"></div>';
  document.body.appendChild(playerDialog);registerRouteCleanup(()=>{if(playerDialog.open)playerDialog.close();playerDialog.remove()});
  let playerOpener=null;
  playerDialog.querySelector('.pd-close').addEventListener('click',()=>playerDialog.close());
  playerDialog.addEventListener('click',e=>{if(e.target===playerDialog)playerDialog.close()});
  playerDialog.addEventListener('close',()=>{if(playerOpener&&document.contains(playerOpener))playerOpener.focus();playerOpener=null});
  function openPlayer(name,opener){
   const key=norm(baseName(name)),same=e=>norm(baseName(e.name))===key,parts=[],summary=[];
   HONOURS_BOARD.forEach(board=>{
    const hits=board.entries.filter(same);if(!hits.length)return;
    if(board.kind==='fielding'){
     playerTotals(board);const p=board.byKey.get(key),r=p&&board.playerRanks.get(p),rows=hits.slice().sort((a,b)=>parseInt(b.year,10)-parseInt(a.year,10));
     summary.push(`${board.title.replace(' Honours','')}: ${p.total}`);
     parts.push(`<section class="pd-section"><h3>${esc(board.title.replace(' Honours',''))}</h3><p class="pd-note">Club total ${p.total} from ${p.seasons} ${p.seasons===1?'season':'seasons'} (${esc(span(p.first,p.last))}). ${board.playerShared.has(r)?'Joint ':''}${r}${r%10===1&&r%100!==11?'st':r%10===2&&r%100!==12?'nd':r%10===3&&r%100!==13?'rd':'th'} of ${board.players.length} at the club.</p><table class="pd-table"><thead><tr><th scope="col">Season</th><th scope="col">Catches</th><th scope="col">${esc(board.second[0])}</th><th scope="col">Total</th></tr></thead><tbody>${rows.map(e=>`<tr><th scope="row">${esc(e.year)}</th><td>${e.ct}</td><td>${e.x}</td><td>${e.total}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">All</th><td>${p.ct}</td><td>${p.x}</td><td>${p.total}</td></tr></tfoot></table></section>`);
    }else if(board.kind==='performance'){
     const rows=hits.slice().sort((a,b)=>parseInt(b.year,10)-parseInt(a.year,10)),label=board.noValue?'':board.metric==='score'?'Score':'Figures';
     summary.push(`${board.title}: ${hits.length}`);
     parts.push(`<section class="pd-section"><h3>${esc(board.title)}</h3><table class="pd-table"><thead><tr><th scope="col">Season</th>${label?`<th scope="col">${label}</th>`:''}</tr></thead><tbody>${rows.map(e=>`<tr><th scope="row">${esc(e.year)}</th>${label?`<td>${esc(e.achievement)}</td>`:''}</tr>`).join('')}</tbody></table></section>`);
    }else{
     parts.push(`<section class="pd-section"><h3>${esc(board.title)}</h3><ul class="pd-list">${hits.map(e=>`<li>${esc(e.from)}\u2013${esc(e.to)}${e.title?` \u00b7 ${esc(e.title)}`:''}</li>`).join('')}</ul></section>`);
    }
   });
   playerDialog.querySelector('h2').textContent=baseName(name);
   playerDialog.querySelector('.pd-body').innerHTML=parts.length?parts.join(''):'<p class="pd-note">No honours board records found.</p>';
   playerOpener=opener||document.activeElement;if(!playerDialog.open)playerDialog.showModal();playerDialog.querySelector('.pd-body').scrollTop=0;playerDialog.querySelector('.pd-close').focus();
  }
  honoursPanel.openPlayer=name=>openPlayer(name,null);
  const mq=window.matchMedia(ONE_BOARD),onChange=()=>show(first);if(mq.addEventListener)mq.addEventListener('change',onChange);else mq.addListener(onChange);registerRouteCleanup(()=>{if(mq.removeEventListener)mq.removeEventListener('change',onChange);else mq.removeListener(onChange)});show(0);
  honoursPanel.focusEntry=(title,key,name)=>{if(query){filterBox.value='';setQuery('')}const idx=HONOURS_BOARD.findIndex(b=>b.title===title);if(idx<0)return;const board=HONOURS_BOARD[idx],count=visibleCount();if(board.grouped||board.kind==='fielding')stateOf(title).open.add(key);if(board.kind==='fielding')Object.assign(stateOf(title),{view:'year',year:key});show(idx-(idx%count));const art=[...pair.querySelectorAll('.honours-board')].find(a=>a.querySelector('h2').textContent===title);if(!art)return;const nameOf=li=>(li.querySelector('.honours-name')||li.querySelector('strong'))?.textContent.trim();const hit=[...art.querySelectorAll('li')].find(li=>nameOf(li)===name&&(board.kind==='fielding'||li.firstElementChild?.textContent.trim()===key));if(!hit)return;setTimeout(()=>{hit.scrollIntoView({block:'center'});hit.classList.add('search-hit');setTimeout(()=>hit.classList.remove('search-hit'),6000)},120)};
  historyControls.set(honoursPanel,{length:0,autoAvailable:false,get current(){return 0},select(){},stopAuto(){},startAuto(){},isAutoPlaying(){return false}});
 }
 function renderTeamHistory(){
  if(teamPanel.dataset.ready)return;
  teamPanel.dataset.ready='true';
  const items=teamHistoryItems();
  if(!items.length){teamPanel.innerHTML='<p class="mut">Earlier team photographs will appear here.</p>';return}
  const tg=historyGroupsHtml(items,x=>x.season,k=>`${k} season`,(x,i)=>`<button class="history-year team-history-entry" type="button" data-team-history-index="${i}"><span>${esc(x.caption)}</span></button>`,'photo','team-hg');
  teamPanel.innerHTML=`<section class="history-experience history-rebuilt team-history-rebuilt">
   <div class="history-visual" aria-live="polite">
    <div class="history-image-frame"><img id="teamHistoryImage" alt=""></div><div class="history-selected-caption"></div>
   </div>
   <div class="history-timeline-shell">
    <div class="history-timeline team-history-list" role="group" aria-label="Team History photographs by season">
     ${tg.html}
    </div>
   </div>
  </section>`;
  const list=teamPanel.querySelector('.team-history-list');
  const buttons=[...teamPanel.querySelectorAll('.team-history-entry')];
  const image=teamPanel.querySelector('#teamHistoryImage');
  const imageFrame=image.closest('.history-image-frame'),caption=teamPanel.querySelector('.history-selected-caption');
  function renderImage(item,stopAuto){
   caption.innerHTML=`<strong>${esc(item.season)} season</strong><span>${esc(item.caption)}</span>`;
   const src=safeAsset(item.image);
   imageFrame.hidden=false;
   imageFrame.classList.toggle('is-empty',!src);
   if(!src){imageFrame.innerHTML='<img id="teamHistoryImage" alt="" hidden>';setNamedPhoto(imageFrame,'','');return}
   renderHistoryImageViewer(imageFrame,{src,alt:item.caption,openLabel:`Open larger view of ${item.caption}`,onOpen:stopAuto});
   setNamedPhoto(imageFrame,src,`${item.caption} photograph`);
  }
  bindHistoryListNavigation({items,buttons,list,panel:teamPanel,onSelect:renderImage,groups:tg.groups,jump:{label:'Jump to a season',options:(keyOf=>{const o=[];items.forEach((x,i)=>{const k=keyOf(x);if(!o.some(e=>e[0]===k))o.push([k,i])});return o})(x=>x.season)}});
 }
 function renderEventsHistory(){
  if(eventsPanel.dataset.ready)return;
  eventsPanel.dataset.ready='true';
  const items=eventHistoryItems();
  if(!items.length){eventsPanel.innerHTML='<p class="mut">Older events will appear here once they move beyond the Recent Events window.</p>';const controls={length:0,autoAvailable:false,get current(){return 0},select(){},stopAuto(){},startAuto(){},isAutoPlaying(){return false}};historyControls.set(eventsPanel,controls);setHistoryToolbar(controls);return}
  const eg=historyGroupsHtml(items,e=>e.date.slice(0,4),k=>k,(event,i)=>`<button class="history-year event-history-entry" type="button" data-event-history-index="${i}"><strong>${esc(fmtLong(event.date))}</strong><span>${esc(event.title)}${event.detail?` \u2013 ${esc(event.detail)}`:''}</span></button>`,'event','event-hg');
  eventsPanel.innerHTML=`<section class="history-experience history-rebuilt event-history-rebuilt"><div class="history-visual" aria-live="polite"><div class="history-image-frame"></div><div class="history-selected-caption"></div><div class="history-external-link"></div></div><div class="history-timeline-shell"><div class="history-timeline event-history-list" role="group" aria-label="Events history by year">${eg.html}</div></div></section>`;
  const list=eventsPanel.querySelector('.event-history-list'),buttons=[...eventsPanel.querySelectorAll('.event-history-entry')],imageFrame=eventsPanel.querySelector('.history-image-frame'),caption=eventsPanel.querySelector('.history-selected-caption'),external=eventsPanel.querySelector('.history-external-link');
  function renderEvent(event,stopAuto){
   const link=event.url?safeHref(event.url,['https:','mailto:']):'';
   external.innerHTML=link?`<a class="history-entry-link btn" href="${link}" target="_blank" rel="noopener noreferrer">${esc(event.action||'Open event link')} \u2197</a>`:'';
   caption.innerHTML=`<strong>${esc(fmtLong(event.date))}${event.time?` ${esc(event.time)}`:''}</strong><span>${esc(event.title)}${event.detail?` \u2013 ${esc(event.detail)}`:''}</span>`;
   const src=safeAsset(event.photo);imageFrame.classList.toggle('is-empty',!src);
   if(!src){imageFrame.innerHTML='';imageFrame.hidden=true;return}
   imageFrame.hidden=false;
   renderHistoryImageViewer(imageFrame,{src,alt:`${event.title}, ${fmtLong(event.date)}`,openLabel:`Open larger view of ${event.title}`,onOpen:stopAuto});
  }
  bindHistoryListNavigation({items,buttons,list,panel:eventsPanel,onSelect:renderEvent,groups:eg.groups,jump:{label:'Jump to a year',options:(keyOf=>{const o=[];items.forEach((x,i)=>{const k=keyOf(x);if(!o.some(e=>e[0]===k))o.push([k,i])});return o})(x=>x.date.slice(0,4))}});
 }
 function renderClubHistory(){
  if(clubPanel.dataset.ready)return;
  clubPanel.dataset.ready='true';
  const items=S.history.map((x,i)=>({year:x[0],description:x[1],images:Array.isArray(x[2])?x[2]:(x[2]?[x[2]]:[]),url:x[3]||'',linkLabel:x[4]||'',index:i}));
  clubPanel.innerHTML=`<section class="history-experience history-rebuilt">
   <div class="history-visual" aria-live="polite"><div class="history-image-frame" id="historyImageFrame"></div><div class="history-selected-caption"></div><div class="history-external-link"></div></div>
   <div class="history-timeline-shell"><div class="history-timeline" role="listbox" tabindex="0" aria-label="Club history entries">
    ${items.map((x,i)=>`<button class="history-year" type="button" role="option" aria-selected="${i===0?'true':'false'}" data-history-index="${i}"><strong>${esc(x.year)}</strong><span>${esc(x.description)}</span></button>`).join('')}
   </div></div>
  </section>`;
  const timeline=clubPanel.querySelector('.history-timeline');
  const buttons=[...clubPanel.querySelectorAll('.history-year')];
  const imageFrame=clubPanel.querySelector('#historyImageFrame'),caption=clubPanel.querySelector('.history-selected-caption'),external=clubPanel.querySelector('.history-external-link');
  function renderClubItem(item,stopAuto){
   external.innerHTML=item.url?`<a class="history-entry-link btn" href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel||'View external source')} ↗</a>`:'';
   caption.innerHTML=`<strong>${esc(item.year)}</strong><span>${esc(item.description)}</span>${item.url?`<a class="history-selected-link" href="${safeHref(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel||'View external source')} ↗</a>`:''}`;
   setNamedPhoto(imageFrame,'','');imageFrame._pnSelect=null;
   const sources=item.images.map(safeAsset).filter(Boolean);
   imageFrame.classList.toggle('is-empty',!sources.length);
   imageFrame.classList.toggle('is-scorebook',sources.length>1);
   if(!sources.length){imageFrame.innerHTML='';imageFrame.hidden=true;return}
     imageFrame.hidden=false;
   if(sources.length===1){
    const alt=`${item.year}: ${item.description}`;
    renderHistoryImageViewer(imageFrame,{src:sources[0],alt,openLabel:`Open larger view of ${item.year} image`,onOpen:stopAuto});
    if(!setNamedPhoto(imageFrame,sources[0],alt))enablePrintedNames(imageFrame,sources[0]);
    return;
   }
   let page=0;
   imageFrame.innerHTML=`<button type="button" class="history-scorebook-image" aria-label="Open larger view of scorebook page 1"><img alt=""></button><div class="history-scorebook-controls"><button type="button" class="history-scorebook-prev" aria-label="Previous scorebook page">‹ <span>Previous</span></button><span class="history-scorebook-position" aria-live="polite"></span><button type="button" class="history-scorebook-next"><span>Next</span> ›</button></div>${historyZoomDialog({closeLabel:'Close enlarged scorebook',dialogClass:'history-scorebook-dialog'})}`;
   const img=imageFrame.querySelector('.history-scorebook-image img'),position=imageFrame.querySelector('.history-scorebook-position'),prev=imageFrame.querySelector('.history-scorebook-prev'),next=imageFrame.querySelector('.history-scorebook-next'),open=imageFrame.querySelector('.history-scorebook-image'),dialog=imageFrame.querySelector('.history-scorebook-dialog'),large=dialog.querySelector('img'),close=dialog.querySelector('.history-scorebook-close');
   wireHistoryZoom(dialog,stopAuto);
   const showPage=n=>{page=Math.max(0,Math.min(sources.length-1,n));const alt=`${item.year}: ${item.description} (page ${page+1} of ${sources.length})`;img.src=sources[page];img.alt=alt;position.textContent=`Page ${page+1} of ${sources.length}`;prev.disabled=page===0;next.disabled=page===sources.length-1;open.setAttribute('aria-label',`Open larger view of scorebook page ${page+1}`)};
   prev.addEventListener('click',()=>{stopAuto();showPage(page-1)});
   next.addEventListener('click',()=>{stopAuto();showPage(page+1)});
   open.addEventListener('click',()=>{stopAuto();large.src=sources[page];large.alt=img.alt;dialog.showModal()});
   close.addEventListener('click',()=>dialog.close());
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
   showPage(0);
  }
  bindHistoryListNavigation({items,buttons,list:timeline,panel:clubPanel,onSelect:renderClubItem,jump:{label:'Jump to an entry',options:items.map((x,i)=>[`${x.year}: ${x.description.length>46?x.description.slice(0,45).trimEnd()+'…':x.description}`,i])}});
 }
 renderClubHistory()
 const initialControls=historyControls.get(clubPanel);
 if(initialControls)setHistoryToolbar(initialControls);
 if(pendingJump&&pendingJump.page==='history'){
  const j=pendingJump;pendingJump=null;
  const tab=$('#'+({honours:'honoursHistoryTab',club:'clubHistoryTab',team:'teamHistoryTab',events:'eventsHistoryTab'})[j.tab]);
  if(tab){
   selectTab(tab,false);
   if(j.tab==='honours'){if(j.player)honoursPanel.openPlayer?.(j.player);else honoursPanel.focusEntry?.(j.board,j.key,j.name)}
   else{const c=historyControls.get(j.tab==='club'?clubPanel:j.tab==='team'?teamPanel:eventsPanel);if(c){c.stopAuto?.();c.select(j.index,{user:true});if(j.photo)showPrintedMark(j.photo,j.name)}}
   setTimeout(()=>document.querySelector('.history-tabs')?.scrollIntoView({block:'start'}),60);
  }
 }
}
function members(){
 const today=new Date();
 const month=today.getMonth()+1,day=today.getDate();
 const winterOpen=month>=10||month<4||(month===4&&day<15);$('#app').innerHTML=`<h1 class="page-title">Members area</h1><div class="members-layout"><div class="members-main"><details class="card training-season" ${winterOpen?'open':''}><summary>Winter training schedules</summary><div class="training-season-content"><section aria-labelledby="junior-training-title"><h3 id="junior-training-title">Junior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Junior winter training schedule</caption><thead><tr><th scope="col">Age group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">U6/7</th><td rowspan="2">Holmewood House</td><td>13:00–14:00</td><td rowspan="2">24th, 31st Jan; 7th, 14th, 21st, 28th Feb; 14th, 21st Mar</td></tr><tr><th scope="row">U8/9/10</th><td>14:00–15:00</td></tr><tr><th scope="row">Transition</th><td rowspan="3">The Judd School</td><td>14:00–15:00</td><td rowspan="3">1st, 15th, 29th Nov; 13th Dec; 10th, 17th, 24th, 31st Jan; 7th, 14th, 21st, 28th Feb; 7th, 14th, 21st Mar</td></tr><tr><th scope="row">U11</th><td>14:00–15:00</td></tr><tr><th scope="row">U13s and U15 girls</th><td>15:00–16:00</td></tr></tbody></table></div></section><section class="senior-training" aria-labelledby="senior-training-title"><h3 id="senior-training-title">Senior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Senior winter training schedule</caption><thead><tr><th scope="col">Group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">Ladies hardball</th><td>The Judd School</td><td>17:30–18:30</td><td>9th, 23rd Jan; 6th, 20th Feb; 6th, 20th Mar</td></tr><tr><th scope="row">Ladies softball</th><td>The Judd School</td><td>20:00–21:00</td><td>8th, 15th, 22nd Mar</td></tr><tr><th scope="row">U15 boys, invited players and men</th><td>Holmewood House</td><td>19:00–20:30</td><td>15th, 22nd, 29th Jan; 5th, 12th, 19th, 26th Feb; 5th, 12th, 19th, 26th Mar; 2nd, 9th, 16th Apr</td></tr></tbody></table></div></section></div></details>
<details class="card training-season" ${winterOpen?'':'open'}><summary>Summer training schedules</summary><div class="training-season-content"><section><h3>Junior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Junior summer training schedule</caption><thead><tr><th scope="col">Age group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">U6/7</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U8/9/10</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">Transition</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U11</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U13s and U15 girls</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr></tbody></table></div></section><section class="senior-training"><h3>Senior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Senior summer training schedule</caption><thead><tr><th scope="col">Group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">Ladies hardball</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">Ladies softball</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U15 boys, invited players and men</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr></tbody></table></div></section></div></details><section class="card" aria-labelledby="club-kit-title"><h2 id="club-kit-title">Club kit</h2><p>Order Penshurst Park Cricket Club match kit from the club shop.</p><p><a class="btn y" href="https://www.mrcrickethockey.com/product-category/club-shop/penshurst-cricket-club/penshurst-cricket-club-match-kit/" target="_blank" rel="noopener noreferrer" title="Open Penshurst Cricket Club match kit shop">Club kit shop ↗</a></p><div class="note">See members WhatsApp channel for Club shop access code.</div><p><b>U15 boy and senior men team players:</b> please have a <a href="https://www.mrcrickethockey.com/product/penshurst-cricket-club-ergo-match-shirt-long-sleeve-navy/" target="_blank" rel="noopener noreferrer">white senior shirt</a>.</p><p><b>U15 girls and senior ladies team players:</b> please have a <a href="https://www.mrcrickethockey.com/product/penshurst-cricket-club-dual-ladies-bespoke-hardball-match-shirt/" target="_blank" rel="noopener noreferrer">blue senior shirt</a>.</p></section>
<section class="card" aria-labelledby="player-development-title"><h2 id="player-development-title">Player development resources</h2><p>Resources for players who want to develop their cricket skills through additional practice and learning. icoachcricket includes games and practices covering batting, bowling, fielding and wicketkeeping, together with technical, tactical, physical and mental areas.</p><p><a class="btn" href="https://icoachcricket.ecb.co.uk/index.php?r=site/index" target="_blank" rel="noopener noreferrer">icoachcricket resources ↗</a> <a class="btn" href="https://www.ecb.co.uk/play/coaching/workshops" target="_blank" rel="noopener noreferrer">ECB player development workshops ↗</a></p></section>
<section class="card" aria-labelledby="coach-training-title"><h2 id="coach-training-title">Coach training</h2><p>Coaches and anyone interested in developing their coaching can use the ECB coaching resources and icoachcricket for ongoing learning, ideas and session support.</p><p><a class="btn" href="https://www.ecb.co.uk/play/coaching/coaches-association" target="_blank" rel="noopener noreferrer">ECB Coaches Association ↗</a> <a class="btn" href="https://icoachcricket.ecb.co.uk/index.php?r=site/login" target="_blank" rel="noopener noreferrer">icoachcricket ↗</a></p></section>
<section class="card" aria-labelledby="umpire-training-title"><h2 id="umpire-training-title">Umpire training</h2><p>The ECB Association of Cricket Officials provides information and development opportunities for cricket officials, including umpires. The ECB also provides umpiring courses for people starting their umpiring journey.</p><p><a class="btn" href="https://www.ecb.co.uk/play/officials/ecb-aco" target="_blank" rel="noopener noreferrer">ECB Association of Cricket Officials ↗</a> <a class="btn" href="https://www.ecb.co.uk/play/officials/courses" target="_blank" rel="noopener noreferrer">ECB umpiring courses ↗</a></p></section>
</div><div class="members-side-stack"><section class="card" aria-labelledby="useful-title"><h2 id="useful-title">Useful links</h2><div class="link-cols">${S.links.filter(g=>g.title!=='Training videos on YouTube').map(g=>`<div><h4>${esc(g.title)}</h4><ul class="link-list">${g.items.map(x=>`<li>${externalLink(x[1],`${esc(x[0])}<span class="external-mark" aria-hidden="true">&nbsp;↗</span>`,{allowed:['https:','mailto:'],rawLabel:true})}${x[2]?`<br><span class="mut">${esc(x[2])}</span>`:''}</li>`).join('')}</ul></div>`).join('')}</div><div class="useful-youtube"><h4>Training videos on YouTube</h4><ul class="link-list">${(S.links.find(g=>g.title==='Training videos on YouTube')?.items||[]).map(x=>`<li>${externalLink(x[1],`${esc(x[0])}<span class="external-mark" aria-hidden="true">&nbsp;↗</span>`,{allowed:['https:','mailto:'],rawLabel:true})}${x[2]?`<br><span class="mut">${esc(x[2])}</span>`:''}</li>`).join('')}</ul></div></section></div></div>`
}
function teams(){
 const contactFallback='To be confirmed after the club elections';
 const coaching=`<details class="teams-group coaching-group" name="teams-section"><summary><span>Coaching team</span><span class="teams-count">${COACHING_TEAM.length} coaches</span></summary><div class="coaching-grid">${COACHING_TEAM.map(coach=>{const photo=coach.photo?`<img class="coach-photo" src="${safeAsset(coach.photo)}" loading="lazy" decoding="async" alt="${esc(coach.name)}">`:`<div class="coach-photo-placeholder"><img src="media/club/club-crest.webp" loading="lazy" decoding="async" alt=""><small>Photo to be added</small></div>`;return `<article class="coach-card">${photo}<div class="coach-copy"><h3>${esc(coach.name)}</h3><dl><div><dt>Quals.</dt><dd>${esc(coach.quals)}</dd></div><div><dt>Role(s)</dt><dd>${coach.roles.map(esc).join('<br>')}</dd></div></dl></div></article>`}).join('')}</div></details>`;
 const groups=TEAM_DIRECTORY.map(group=>`<details class="teams-group" name="teams-section"><summary><span>${esc(group.group)}</span><span class="teams-count">${group.teams.length} ${group.teams.length===1?'team':'teams'}</span></summary><div class="teams-grid">${group.teams.map(team=>{const photo=team.photo?`<div class="team-photo-frame" data-src="${safeAsset(team.photo)}" data-name="${esc(team.name)}"></div>`:`<div class="team-photo-placeholder"><img src="media/club/club-crest.webp" loading="lazy" decoding="async" alt="Penshurst Park Cricket Club crest"><small>Team photo will be added</small></div>`;const contact=team.contact||contactFallback;const whatsapp=team.whatsapp?`<a class="btn team-whatsapp" href="${safeHref(team.whatsapp)}" target="_blank" rel="noopener noreferrer">Contact on WhatsApp ↗</a>`:'';return `<article class="team-directory-card">${photo}<div class="team-directory-copy"><h3>${esc(team.name)}</h3><dl><div><dt>Current league</dt><dd>${esc(team.league||'To be confirmed')}</dd></div><div><dt>Contact</dt><dd>${esc(contact)}</dd></div></dl>${whatsapp}</div></article>`}).join('')}</div></details>`).join('');
 $('#app').innerHTML=`<h1 class="page-title">Our teams</h1><section class="teams-directory" aria-label="Penshurst Park Cricket Club teams">${coaching}${groups}</section><section class="card teams-play-cricket" aria-labelledby="play-cricket-teams-title"><h2 id="play-cricket-teams-title">Fixtures, results and statistics</h2><p>Visit Play-Cricket for published team fixtures, results, tables and player statistics.</p><a class="btn y" href="https://penshurstpark.play-cricket.com/Teams" target="_blank" rel="noopener noreferrer">View PPCC teams on Play-Cricket ↗</a></section>`;
 document.querySelectorAll('.team-photo-frame').forEach(frame=>{const name=frame.dataset.name;renderHistoryImageViewer(frame,{src:frame.dataset.src,alt:`${name} team photograph`,openLabel:`Open larger view of the ${name} team photograph`});const img=frame.querySelector('.history-zoom-image img');if(img){img.loading='lazy';img.decoding='async'}const entry=photoEntry(frame.dataset.src);if(entry){const open=frame.querySelector('.history-zoom-image');if(open)open.setAttribute('aria-label',`Open larger view of the ${name} team photograph, with names`);frame.addEventListener('click',e=>{if(!e.target.closest('.history-zoom-image'))return;e.stopPropagation();e.preventDefault();openNamedDialog(entry,name)},true)}});
 // Only one section is open at a time: opening one closes the others, including when "Find a name" opens it.
 const sections=[...document.querySelectorAll('.teams-group')];
 sections.forEach(section=>{
  section.addEventListener('toggle',()=>{if(section.open)sections.forEach(other=>{if(other!==section)other.open=false})});
  // Closing a long section above can push the chosen heading off screen, so bring it back into view.
  section.querySelector('summary').addEventListener('click',()=>setTimeout(()=>{
   const top=section.getBoundingClientRect().top,header=document.querySelector('header'),edge=getComputedStyle(header).position==='sticky'?header.offsetHeight:0;
   if(section.open&&(top<edge||top>innerHeight-120))window.scrollTo({top:scrollY+top-edge-12});
  },60));
 });
 if(pendingJump&&pendingJump.page==='teams'){
  const j=pendingJump;pendingJump=null;
  setTimeout(()=>{
   const card=[...document.querySelectorAll(j.card==='coach'?'.coach-card':'.team-directory-card')].find(c=>c.querySelector('h3')?.textContent.trim()===j.title);
   if(!card)return;
   const group=card.closest('details');if(group)group.open=true;
   card.scrollIntoView({block:'center'});card.classList.add('search-hit');setTimeout(()=>card.classList.remove('search-hit'),6000);
  },80);
 }
}

function joinus(){$('#app').innerHTML=`<h1 class="page-title">Join us</h1><div class="card"><a class="btn y" href="${safeHref(CFG.form)}" target="_blank" rel="noopener noreferrer">Register as a new member</a> <a class="btn" href="${safeHref(CFG.taster)}" target="_blank" rel="noopener noreferrer">Trial session registration</a> <a class="btn" href="${safeHref(CFG.camp)}" target="_blank" rel="noopener noreferrer">Summer camp registration</a></div><section class="card cricketer-exchange" aria-labelledby="cricketer-exchange-title"><img class="cricketer-exchange-logo" src="media/club/cricketer-exchange.webp" alt="Cricketer Exchange"><div><h2 id="cricketer-exchange-title">Cricketer Exchange</h2><a class="btn y" href="https://cricketerexchange.com/club/penshurst-park-cricket-club" target="_blank" rel="noopener noreferrer">View Penshurst Park CC on Cricketer Exchange ↗</a></div></section><div class="join-posters"><section class="poster-card"><h2>Recruitment poster</h2><img id="poster2026" loading="lazy" decoding="async" src="media/posters/recruitment-poster.webp" alt="Penshurst Park recruitment poster 2026"><div class="poster-actions"><button type="button" class="y" data-save-poster="poster2026" data-filename="Penshurst-Park-Recruitment-2026.webp">Save poster</button><button type="button" data-print-poster="poster2026">Send to printer</button></div></section><section class="poster-card"><h2>Youth recruitment poster</h2><img id="poster2027" loading="lazy" decoding="async" src="media/posters/youth-recruitment-poster.webp" alt="Penshurst Park youth recruitment poster 2027"><div class="poster-actions"><button type="button" class="y" data-save-poster="poster2027" data-filename="Penshurst-Park-Youth-Recruitment-2027.webp">Save poster</button><button type="button" data-print-poster="poster2027">Send to printer</button></div></section></div>`;initPosterActions()}
function initPosterActions(){
 document.querySelectorAll('[data-save-poster]').forEach(b=>b.addEventListener('click',()=>{const img=document.getElementById(b.dataset.savePoster);if(!img)return;const a=document.createElement('a');a.href=img.src;a.download=b.dataset.filename||'poster.webp';document.body.appendChild(a);a.click();a.remove()}));
 document.querySelectorAll('[data-print-poster]').forEach(b=>b.addEventListener('click',()=>{
  const img=document.getElementById(b.dataset.printPoster);
  if(!img)return;
  const frame=document.createElement('iframe');
  frame.title='Poster print view';
  frame.setAttribute('aria-hidden','true');
  frame.style.position='fixed';
  frame.style.width='1px';
  frame.style.height='1px';
  frame.style.right='0';
  frame.style.bottom='0';
  frame.style.border='0';
  frame.style.opacity='0';
  document.body.appendChild(frame);
  const doc=frame.contentDocument;
  doc.open();
  doc.write('<!doctype html><html><head><title>Print poster</title></head><body></body></html>');
  doc.close();
  // A constructed style sheet is not inline <style> text, so the page's security policy can forbid inline styles.
  const printSheet=new frame.contentWindow.CSSStyleSheet();
  printSheet.replaceSync('@page{margin:10mm}html,body{margin:0;width:100%;height:100%}body{display:flex;align-items:center;justify-content:center}img{display:block;max-width:100%;max-height:100vh;object-fit:contain}');
  doc.adoptedStyleSheets=[printSheet];
  const printImage=doc.createElement('img');printImage.id='print-image';printImage.alt='Poster';
  doc.body.appendChild(printImage);printImage.src=img.src;
  const printAndRemove=()=>{try{frame.contentWindow.focus();frame.contentWindow.print()}finally{setTimeout(()=>frame.remove(),1000)}};
  if(printImage.complete)printAndRemove();else printImage.addEventListener('load',printAndRemove,{once:true});
 }))
}
function fundraising(){$('#app').innerHTML=`<h1 class="page-title">Fundraising</h1><section class="card"><p>The fundraising committee welcomes members, suggestions and contributions. We will shortly be raising funds towards some major projects, including the extension of our fabulous clubhouse.</p></section><section class="card fundraising-sponsor" aria-labelledby="sponsor-title"><h2 id="sponsor-title">Join as a Sponsor</h2><p>Interested in supporting Penshurst Park Cricket Club? Get in touch to discuss sponsorship opportunities.</p><p><a class="btn y" href="mailto:jake_cheesman@yahoo.com?subject=Becoming%20a%20sponsor%20of%20PPCC">Join as a Sponsor</a></p></section><section class="card"><section aria-labelledby="easyfundraising-title"><h2 id="easyfundraising-title">Easyfundraising</h2><p>Our easyfundraising page is available all year round and can help make some funds for the club. It can be used to turn everyday online shopping into FREE donations when you use it to shop, with over 8,000 retailers such as eBay, John Lewis &amp; Partners, Argos, ASOS and Tesco.</p><p>Register here and we'll get an extra £5 when you reach your first £5 in donations:</p><a class="btn y" href="https://www.easyfundraising.org.uk/support-a-good-cause/step-1/?invite=ZI7EXX&amp;referral-campaign=c2s&amp;utm_campaign=web-referral&amp;utm_medium=referral&amp;utm_source=whatsapp&amp;char=186585" target="_blank" rel="noopener noreferrer">Register with Easyfundraising ↗</a></section></section>`}
const SOCIAL_ICONS={
 Facebook:'<svg class="social-svg social-facebook" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1877F2"/><path fill="#fff" d="M27.2 42V27.1h5l.8-5.8h-5.8v-3.7c0-1.7.5-2.8 2.9-2.8h3.1V9.6c-.5-.1-2.4-.2-4.6-.2-4.6 0-7.7 2.8-7.7 7.9v4.4h-5.2v5.8h5.2V42h6.3Z"/></svg>',
 Instagram:'<svg class="social-svg social-instagram" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="igDesktopGradient" cx="30%" cy="108%" r="115%"><stop offset="0" stop-color="#FFD600"/><stop offset=".28" stop-color="#FF7A00"/><stop offset=".52" stop-color="#FF0169"/><stop offset=".76" stop-color="#D300C5"/><stop offset="1" stop-color="#7638FA"/></radialGradient></defs><circle cx="24" cy="24" r="23" fill="url(#igDesktopGradient)"/><rect x="13" y="13" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="31.4" cy="16.8" r="1.9" fill="#fff"/></svg>',
 YouTube:'<svg class="social-svg social-youtube" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#FF0000"/><rect x="11" y="16" width="26" height="17" rx="5" fill="#fff"/><path fill="#FF0000" d="M21 20.3 29.2 24 21 27.7Z"/></svg>'
};
$('#soc').innerHTML=CFG.social.map(s=>{const name=s[0],url=s[1],icon=SOCIAL_ICONS[name]||esc(name);return externalLink(url,`${icon}<span class="sr-only">${esc(name)}</span>`,{className:'btn social-btn',title:`Open ${name}`,ariaLabel:`Open ${name} (opens in a new tab)`,rawLabel:true})}).join('');
if(CFG.sponsors.length){$('#sponsorList').innerHTML=CFG.sponsors.map(x=>`<li><a href="${safeHref(x[1],['https:','mailto:'])}" target="_blank" rel="noopener noreferrer">${x[2]?`<img src="${safeAsset(x[2])}" loading="lazy" decoding="async" alt="${esc(x[0])}">`:esc(x[0])}</a></li>`).join('');$('#sponsors').hidden=false}
/* Name search: finds a name on the honours boards, history, events and teams, and jumps to that place. */
(function initNameSearch(){
 const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[.,'\u2019()\-]/g,' ').replace(/\s+/g,' ').trim();
 let index=null;
 function buildIndex(){
  const out=[];
  const add=(cat,label,sub,name,text,jump)=>out.push({cat,label,sub,name,text:norm(text||name),jump,f:cat===0?(/^bowling/i.test(label)?'bowling':/^batting/i.test(label)?'batting':/^(fielding|wicket)/i.test(label)?'fielding':'officials'):cat===1?'club':(cat===2||cat===4)?'teams':'other'});
  HONOURS_BOARD.forEach(board=>{if(board.kind!=='fielding')return;const m=new Map();board.entries.forEach(e=>{const n=e.name.replace(/\s*\(junior\)\s*/i,' ').trim(),k=norm(n);if(!m.has(k))m.set(k,{name:n,years:[],total:0});const p=m.get(k);p.years.push(parseInt(e.year,10));p.total+=e.total});m.forEach(p=>{const a=Math.min(...p.years),b=Math.max(...p.years);add(0,board.title,`club total ${p.total} \u00b7 ${p.years.length} ${p.years.length===1?'season':'seasons'}, ${a===b?a:`${a}\u2013${b}`}`,p.name,p.name,{page:'history',tab:'honours',player:p.name})})});
  HONOURS_BOARD.forEach(board=>board.entries.forEach(e=>{
   if(board.kind==='fielding'){}
   else if(board.kind==='performance'){add(0,board.title,`${e.year}${e.achievement&&!board.noValue?` \u2013 ${e.achievement}`:''}`,e.name,e.name,{page:'history',tab:'honours',board:board.title,key:e.year,name:e.name})}
   else{add(0,board.title,`${e.from}\u2013${e.to}${e.title?`, ${e.title}`:''}`,e.name,`${e.name} ${e.title||''}`,{page:'history',tab:'honours',board:board.title,key:e.from,name:e.name})}
  }));
  S.history.forEach((x,i)=>add(1,'Club history',x[0],x[1],x[1],{page:'history',tab:'club',index:i}));
  const teamItems=teamHistoryItems();
  PHOTO_NAMES.forEach(p=>{
   const i=S.history.findIndex(x=>[].concat(x[2]||[]).includes(p.image)),t=teamItems.findIndex(x=>x.image===p.image);
   if(i>=0){const year=String(S.history[i][0]).split('|')[0].trim();p.names.forEach(n=>add(1,'Club history',`${year} \u00b7 named on the photograph`,n,n,{page:'history',tab:'club',index:i,photo:p.image,name:n}))}
   else if(t>=0){p.names.forEach(n=>add(2,'Team history',`${teamItems[t].season} season \u00b7 named on the photograph`,n,n,{page:'history',tab:'team',index:t}))}
   else{const team=TEAM_DIRECTORY.flatMap(g=>g.teams).find(x=>x.photo===p.image);if(team)p.names.forEach(n=>add(4,'Our teams',`${team.name} \u00b7 named on the photograph`,n,n,{page:'teams',card:'team',title:team.name}))}
  });
  teamHistoryItems().forEach((x,i)=>add(2,'Team history',`${x.season} season`,x.caption,x.caption,{page:'history',tab:'team',index:i}));
  const old=eventHistoryItems();
  S.ev.forEach(ev=>{const i=old.indexOf(ev),text=`${ev.title} ${ev.detail||''}`;add(3,i>=0?'Events history':'Events',fmtLong(ev.date),`${ev.title}${ev.detail?` \u2013 ${ev.detail}`:''}`,text,i>=0?{page:'history',tab:'events',index:i}:{page:'home'})});
  COACHING_TEAM.forEach(c=>add(4,'Coaching team',(c.roles||[]).join(', '),c.name,c.name,{page:'teams',card:'coach',title:c.name}));
  TEAM_DIRECTORY.forEach(g=>g.teams.forEach(t=>{if(t.contact)add(4,'Our teams',`${t.name} contact`,t.contact,t.contact,{page:'teams',card:'team',title:t.name})}));
  return out;
 }
 const groupNames=['Honours boards','Club history','Team history','Events','Teams and coaches'];
 const FILTERS=[['all','All'],['batting','Batting'],['bowling','Bowling'],['fielding','Fielding & keeping'],['club','Club history'],['teams','Teams'],['officials','Officials'],['other','Other']];
 let filter='all',filterSel=null;
 let dialog=null,input,status,list,results=[];
 function mark(text,tokens){
  const ts=tokens.filter(t=>t.length>1).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  if(!ts.length)return esc(text);
  return String(text).split(new RegExp(`(${ts.join('|')})`,'gi')).map((p,i)=>i%2?`<mark>${esc(p)}</mark>`:esc(p)).join('');
 }
 function render(){
  const q=norm(input.value),tokens=q.split(' ').filter(Boolean);
  const setCounts=counts=>FILTERS.forEach(([k,l],n)=>{filterSel.options[n].textContent=counts&&k!=='all'?`${l} (${counts[k]||0})`:counts?`${l} (${counts.all})`:l});
  if(q.length<2){results=[];list.innerHTML='';setCounts(null);status.textContent='Type at least two letters of a name.';return}
  const found=(index||(index=buildIndex())).filter(r=>tokens.every(t=>r.text.includes(t)));
  const counts={all:found.length};found.forEach(r=>{counts[r.f]=(counts[r.f]||0)+1});setCounts(counts);
  results=filter==='all'?found:found.filter(r=>r.f===filter);
  if(!results.length){list.innerHTML='';status.textContent=found.length?`No matches in ${FILTERS.find(f=>f[0]===filter)[1]}, but ${found.length} ${found.length===1?'place matches':'places match'} in All.`:'No matches. Try just the surname.';return}
  status.textContent=`${results.length} ${results.length===1?'place':'places'} found. Choose one to go there.`;
  let last=-1,html='';
  results.forEach((r,i)=>{
   if(r.cat!==last){last=r.cat;const n=results.filter(x=>x.cat===r.cat).length;html+=`<li class="ns-group" role="presentation">${groupNames[r.cat]} <span>(${n})</span></li>`}
   const shown=r.name.length>110?r.name.slice(0,107)+'\u2026':r.name;
   html+=`<li><button type="button" class="ns-result" data-i="${i}"><span class="ns-place">${esc(r.label)} \u00b7 ${esc(r.sub)}</span><span class="ns-name">${mark(shown,tokens)}</span></button></li>`;
  });
  list.innerHTML=html;
 }
 function build(){
  dialog=document.createElement('dialog');dialog.className='name-search-dialog';dialog.setAttribute('aria-labelledby','nsTitle');
  dialog.innerHTML='<form method="dialog" class="ns-head"><h2 id="nsTitle">Find a name</h2><button class="ns-close" aria-label="Close search">\u00d7</button></form><label for="nsInput" class="sr-only">Name to find</label><div class="ns-bar"><input id="nsInput" type="search" autocomplete="off" spellcheck="false" placeholder="Type a name, for example Duke"><div class="ns-filter"><label for="nsFilter" class="sr-only">Show</label><select id="nsFilter">'+FILTERS.map(f=>`<option value="${f[0]}">${f[1]}</option>`).join('')+'</select></div></div><p class="ns-status" aria-live="polite"></p><ol class="ns-results"></ol>';
  document.body.appendChild(dialog);
  input=dialog.querySelector('#nsInput');status=dialog.querySelector('.ns-status');list=dialog.querySelector('.ns-results');
  const narrow=window.matchMedia('(max-width:480px)'),setPh=()=>{input.placeholder=narrow.matches?'Name, e.g. Duke':'Type a name, for example Duke'};setPh();narrow.addEventListener('change',setPh);
  filterSel=dialog.querySelector('#nsFilter');filterSel.value=filter;
  filterSel.addEventListener('change',()=>{filter=filterSel.value;render();input.focus()});
  input.addEventListener('input',render);
  dialog.addEventListener('click',e=>{if(e.target===dialog){dialog.close();return}const b=e.target.closest('.ns-result');if(!b)return;const r=results[Number(b.dataset.i)];if(!r)return;pendingJump=r.jump;dialog.close();goTo(r.jump.page)});
 }
 const vv=window.visualViewport,fitView=()=>{if(!dialog||!vv)return;dialog.style.setProperty('--ns-vh',`${Math.round(vv.height)}px`);dialog.style.setProperty('--ns-top',`${Math.round(vv.offsetTop)}px`)};
 if(vv){vv.addEventListener('resize',fitView);vv.addEventListener('scroll',fitView)}
 function open(){if(!dialog)build();closeMenu();dialog.showModal();fitView();input.select();render()}
 document.addEventListener('click',e=>{if(e.target.closest('.nav-search'))open()});
})();
syncUrl();{const brand=document.querySelector('a.brand');if(brand)brand.setAttribute('href',urlFor('home'))}route();

// Discourage casual saving of club photographs while leaving logos/posters unaffected.
document.addEventListener('contextmenu',e=>{
 const img=e.target.closest('img');
 if(!img)return;
 const src=img.getAttribute('src')||'';
 if(src.startsWith('media/history/')||src.startsWith('media/teams/')||img.closest('.event-media'))e.preventDefault();
});
document.addEventListener('dragstart',e=>{
 const img=e.target.closest('img');
 if(!img)return;
 const src=img.getAttribute('src')||'';
 if(src.startsWith('media/history/')||src.startsWith('media/teams/')||img.closest('.event-media'))e.preventDefault();
});

function setupChristmasSnow(){
  const hero=document.querySelector('.hero');
  if(!hero||hero.querySelector('.christmas-snow'))return;
  const layer=document.createElement('div');layer.className='christmas-snow';layer.setAttribute('aria-hidden','true');
  const glyphs=['❄','❅','❆'];
  for(let i=0;i<42;i++){
    const f=document.createElement('span');f.className='christmas-flake';f.textContent=glyphs[i%3];
    f.style.setProperty('--x',`${(i*37)%101}%`);
    f.style.setProperty('--size',`${9+(i*7)%11}px`);
    f.style.setProperty('--dur',`${5.4+(i%8)*.72}s`);
    f.style.setProperty('--delay',`${-(i%13)*.63}s`);
    f.style.setProperty('--drift',`${-22+(i*19)%45}px`);
    f.style.setProperty('--op',`${.48+(i%5)*.11}`);
    layer.appendChild(f);
  }
  hero.appendChild(layer);
}
function refreshChristmasVisuals(){
  const active=document.documentElement.classList.contains('christmas-mode');
  const existing=document.querySelector('.christmas-snow');
  if(active){setupChristmasSnow();}
  else if(existing){existing.remove();}
}



function setupEasterChicks(){
 const hero=document.querySelector('.hero');
 if(!hero)return;
 const old=hero.querySelector('.easter-chicks');
 if(!document.documentElement.classList.contains('easter-mode')){if(old)old.remove();return}
 if(old)return;
 const layer=document.createElement('div');layer.className='easter-chicks';layer.setAttribute('aria-hidden','true');
 for(let i=0;i<16;i++){
  const chick=document.createElement('span');chick.className='easter-chick';
  chick.style.setProperty('--x',`${3+(i*29)%94}%`);
  chick.style.setProperty('--size',`${22+(i*7)%13}px`);
  chick.style.setProperty('--dur',`${10+(i%7)*1.35}s`);
  chick.style.setProperty('--delay',`${-(i%11)*1.1}s`);
  chick.style.setProperty('--drift',`${-55+(i*23)%111}px`);
  chick.style.setProperty('--sway',`${-16+(i*17)%33}px`);
  chick.style.setProperty('--frame',`${i%4}`);
  layer.appendChild(chick);
 }
 hero.appendChild(layer);
}
function refreshEasterVisuals(){setupEasterChicks()}

function setupHalloweenSpiders(){
 const hero=document.querySelector('.hero'); if(!hero)return;
 const old=hero.querySelector('.halloween-spiders');
 if(!document.documentElement.classList.contains('halloween-mode')){if(old)old.remove();return}
 if(old)return;
 const layer=document.createElement('div');layer.className='halloween-spiders';layer.setAttribute('aria-hidden','true');
 for(let i=0;i<10;i++){
  const wrap=document.createElement('span');wrap.className='halloween-spider-drop';
  wrap.style.setProperty('--x',`${5+(i*31)%90}%`);wrap.style.setProperty('--size',`${18+(i*5)%10}px`);
  wrap.style.setProperty('--dur',`${9+(i%6)*1.4}s`);wrap.style.setProperty('--delay',`${-(i%8)*1.35}s`);
  wrap.style.setProperty('--run',`${i%2?45:-45}px`);
  const thread=document.createElement('i');thread.className='spider-thread';
  const spider=document.createElement('b');spider.className='spider-body';wrap.append(thread,spider);layer.appendChild(wrap);
 }
 hero.appendChild(layer);
}
function refreshHalloweenVisuals(){setupHalloweenSpiders()}

function wireSeasonCycleTarget(target){
 if(!target||target.dataset.seasonCycleReady==='true')return;
 target.dataset.seasonCycleReady='true';
 if(target.tagName!=='BUTTON'){target.setAttribute('role','button');target.setAttribute('tabindex','0')}
 target.setAttribute('aria-label','Next seasonal preview');
 const activate=e=>{if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;if(e.type==='keydown')e.preventDefault();window.PPCCSeason?.next()};
 target.addEventListener('click',activate);target.addEventListener('keydown',activate);
}
function wireSeasonCycleTargets(){
 wireSeasonCycleTarget(document.querySelector('.hero-logo'));
}
function refreshSeasonalHomeVisuals(){
 refreshChristmasVisuals();
 refreshEasterVisuals();
 refreshHalloweenVisuals();
 setupSeasonalHeroObjects();
 wireSeasonCycleTargets();
}
function setupSeasonalHeroObjects(){
 const hero=document.querySelector('.hero'); if(!hero)return;
 let layer=hero.querySelector('.seasonal-hero-objects');
 const mode=document.documentElement.classList.contains('christmas-mode')?'christmas':document.documentElement.classList.contains('easter-mode')?'easter':document.documentElement.classList.contains('halloween-mode')?'halloween':'normal';
 if(mode==='normal'){if(layer)layer.remove();return}
 if(!layer){layer=document.createElement('div');layer.className='seasonal-hero-objects';layer.innerHTML='<span class="seasonal-object seasonal-left" aria-hidden="true"></span><span class="seasonal-object seasonal-right" aria-hidden="true"></span>';hero.appendChild(layer)}
 layer.dataset.season=mode;wireSeasonCycleTargets();
}
document.addEventListener('DOMContentLoaded',refreshSeasonalHomeVisuals);
window.addEventListener('ppcc:season',refreshSeasonalHomeVisuals);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&cur==='home')requestAnimationFrame(refreshSeasonalHomeVisuals)});

