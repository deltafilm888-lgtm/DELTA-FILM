import { wireCompare } from './compare.js';
import { inject } from '@vercel/analytics';
import './styles.css';
import { byId, contact, asset, featured, films, projects, television, heroLabel, icon, mediaMarkup, projectInner } from './render.js';

const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
const noMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// Safari doesn't normally expose connection speed. A slow transfer of our
// own non-cached fonts/poster is another signal; ignore server latency.
function slowConnection() {
  const link = navigator.connection;
  if (link?.saveData || /2g|3g/.test(link?.effectiveType || '') ||
      (link?.downlink > 0 && link.downlink < 3)) return true;
  return performance.getEntriesByType('resource').some(entry => {
    const ms = entry.responseEnd - entry.responseStart;
    return entry.name.startsWith(location.origin + '/') && entry.transferSize > 0 &&
      entry.encodedBodySize >= 40000 && ms > 300 && entry.encodedBodySize * 8 / ms < 2600;
  });
}

function runPremiere(){
 const zone=$('.full-shot'), holder=$('.cinema-under'), label=$('.serif-set'), pause=$('.pause'), entire=$('.entire');
 const toggleMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const portrait=matchMedia('(max-aspect-ratio: 9/10)');
 const compact = matchMedia('(max-width: 820px), (pointer: coarse)');
 const mobile = () => portrait.matches || compact.matches;
 let limited = slowConnection();
 const picks=$$('[data-pick]');
 let manual=noMotion()||!!navigator.connection?.saveData, current=0, active=null, wipe=null;
 const clipFor=i=>portrait.matches?films[i].phone:films[i].wide;
 const slides=new Map();
 const visible=()=>!document.hidden&&!$('#player')?.open&&zone.getBoundingClientRect().bottom>90;
 const allowWarm=()=>!manual&&!noMotion()&&!limited&&visible();


 // Reuse the server-rendered responsive poster while the first clip buffers.
 const initial = $('[data-initial]', holder);
 slides.set(0, {clip:clipFor(0), layer:initial, poster:$('img',initial), video:null});
 // Use one persistent player per slide and pick only one encode for this viewport.
 function slideFor(i){
   const clip=clipFor(i);
   const previous=slides.get(i);
   if(previous?.clip===clip)return previous;
   if(previous){
     const v=previous.video;
     if(v){v.pause();v.removeAttribute('src');v.load()}
     previous.layer.remove();
   }
   const layer=document.createElement('div');
   layer.className='exposure';
   layer.dataset.clip=clip;
   const poster=new Image();
   poster.alt='';poster.draggable=false;poster.className='art-'+featured[i].id;
   poster.fetchPriority=i===current?'high':'low';
   poster.src=asset(clip);
   layer.append(poster);
   holder.append(layer);
   const slide={clip,layer,poster,video:null};
   slides.set(i,slide);
   return slide;
 }
 function buffered(v) {
   return v?.buffered.length && v.buffered.start(0)<.1 && v.buffered.end(0)>=v.duration-.12;
 }
 function discardPartial(slide) {
   const v=slide.video;
   if(!v || slide===active || buffered(v))return;
   slide.video=null;
   v.pause();
   v.removeAttribute('src');
   v.load();
   v.remove();
 }
 function prepare(slide){
   if(slide.video)return slide.video;
   const v=document.createElement('video');
   slide.video=v;
   v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.disablePictureInPicture=true;
   v.preload='auto';
   v.className=slide.poster.className;
   // Mobile loads the selected clip first. Fetch at most one neighbour,
   // only after the visible video has completely buffered on a fast link.
   v.addEventListener('progress',()=>{
     if (slide===active && !v.paused && mobile() && buffered(v)) warm();
   });
   v.addEventListener('playing',()=>{
     if(slide!==active || slide.video!==v){v.pause();return}
     v.classList.add('lit');
     warm();
   });
   v.addEventListener('error',()=>{
     if(slide.video!==v)return;
     v.remove();slide.video=null;
     if(slide===active){manual=true;run()}
   },{once:true});
   slide.layer.append(v);
   const lite=portrait.matches && limited;
   v.src='/assets/'+slide.clip+(lite?'-lite':'')+'.mp4';
   v.load();
   return v;
 }
 function warm(){
   if(!allowWarm())return;
   if(mobile()){
     if(buffered(active.video))prepare(slideFor((current+1)%films.length));
     return;
   }
   for(let step=1;step<films.length;step++)prepare(slideFor((current+step)%films.length));
 }
 function run(){
   pause.classList.toggle('stopped',manual);
   pause.setAttribute('aria-label',manual?'Resume preview':'Pause preview');
   if(manual||!visible()){active.video?.pause();return}
   const v=prepare(active);
   // Give the high-detail mountain shot a small head start only on first load.
   // The poster is the exact first frame. Navigation always bypasses this wait.
   if(active.clip==='hq-eyes-wide'&&!v.started&&allowWarm()){
     if(v.priming)return;
     v.priming=true;
     let timer;
     const start=()=>{
       clearTimeout(timer);
       v.removeEventListener('progress',check);
       v.removeEventListener('canplay',check);
       v.started=true;
       if(v===active.video)run();
     };
     const check=()=>{
       if(v.buffered.length&&v.buffered.end(0)>=1.25)start();
     };
     v.addEventListener('progress',check);
     v.addEventListener('canplay',check);
     timer=setTimeout(start,1050);
     check();
     return;
   }
   if(v.paused)v.play()?.catch(error=>{
     if(v===active.video&&error.name==='NotAllowedError'){manual=true;run()}
   });
 }
 function present(i,dir=1){
   const old=active, film=films[i], p=featured[i];
   wipe?.cancel();
   holder.querySelector('.leaving')?.classList.remove('leaving');
   if(old?.video){old.video.started=true;old.video.pause()}
   old?.layer.classList.remove('current');
   current=i;
   active=slideFor(i);
   if(mobile() || limited)slides.forEach(discardPartial);
   const {layer}=active;
   layer.classList.add('current');
   active.poster.fetchPriority='high';
   zone.dataset.film=p.id;
   entire.dataset.play=p.id;entire.setAttribute('aria-label','Play '+p.name);
   label.innerHTML=heroLabel(i);
   picks.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
   if(old?.layer.isConnected&&!noMotion()){
     old.layer.classList.add('leaving');
     wipe=layer.animate([{clipPath:dir<0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:350,easing:'cubic-bezier(.55,0,.15,1)'});
     wipe.onfinish=()=>old.layer.classList.remove('leaving');
     label.getAnimations().forEach(a=>a.cancel());
     label.animate([{opacity:.18,transform:'translateY(11px)'},{opacity:1,transform:'translateY(0)'}],{duration:325,easing:'ease-out'});
   }
   run();
 }
 present(0);
 // Stills are available even on devices which defer media buffering.
 if(!navigator.connection?.saveData)films.forEach((_,i)=>slideFor(i));
 picks.forEach((button,i)=>{
   const hint=()=>{if(!mobile()&&i!==current&&allowWarm())prepare(slideFor(i))};
   button.addEventListener('pointerenter',hint);
   button.addEventListener('focus',hint);
 });
 navigator.connection?.addEventListener?.('change',()=>{
   limited=slowConnection();
   if(limited)slides.forEach(discardPartial);
 });
 const step=dir=>present((current+dir+featured.length)%featured.length,dir);
 pause.onclick=()=>{manual=!manual;run()};
 picks.forEach((b,i)=>b.onclick=()=>{if(i!==current)present(i,i-current)});
 $$('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));
 let start=null,swipeEnd=0;
 zone.addEventListener('pointerdown',e=>{
   if(e.button!==0||e.target.closest('.movie-desk,.serif-set a'))return;
   start={id:e.pointerId,x:e.clientX,y:e.clientY};
   e.target.setPointerCapture?.(e.pointerId);
 });
 zone.addEventListener('pointercancel',()=>{start=null});
 zone.addEventListener('pointerup',e=>{
   if(!start||e.pointerId!==start.id)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){swipeEnd=performance.now()+390;step(dx<0?1:-1)}
 });
 zone.addEventListener('click',e=>{if(e.detail&&performance.now()<swipeEnd&&e.target===entire){e.preventDefault();e.stopPropagation()}},true);
 document.addEventListener('keydown',e=>{
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||$('#player').open||!$('.mobile-nav').hidden||e.target.matches('input,textarea,select'))return;
   if(zone.getBoundingClientRect().bottom<110||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
   if(e.target.matches('[data-pick]'))picks[current].focus({preventScroll:true});
 });
 function headerState(){document.body.classList.toggle('away',scrollY>16)}
 headerState();addEventListener('scroll',headerState,{passive:true});
 portrait.addEventListener('change',()=>{
   if(active.clip!==clipFor(current))present(current);
   if(active.video?.readyState>=2)warm();
 });
 toggleMotion.addEventListener('change',()=>{manual=noMotion();run()});
 new MutationObserver(run).observe($('#player'),{attributes:true,attributeFilter:['open']});
 if('IntersectionObserver' in window)new IntersectionObserver(run,{threshold:[0,.1,.16,.5]}).observe(zone);
 document.addEventListener('visibilitychange',run);
 matchMedia('(min-width:821px)').addEventListener('change',e=>{if(e.matches&&!$('.mobile-nav').hidden)toggleMenu(false)});
 const mark=$('.fd-window');
 if(mark && 'IntersectionObserver' in window && !navigator.connection?.saveData){
   let drive=null;
   new IntersectionObserver(([e])=>{
      if(!e.isIntersecting||noMotion()){drive?.pause();return}
      if(!drive){
        drive=document.createElement('video');drive.muted=true;drive.loop=true;drive.playsInline=true;
        drive.src='/assets/drive.mp4';drive.disablePictureInPicture=true;
        drive.addEventListener('playing',()=>drive.classList.add('lit'));mark.append(drive);
      }
      drive.play()?.catch(()=>{});
   }).observe(mark);
   toggleMotion.addEventListener('change',()=>{if(noMotion())drive?.pause()});
 }
}

// Count only public portfolio URLs. Keep query strings, fragments and form
// contents out of aggregate reports. Recheck consent on every navigation.
let counting = false;
function startPageCounts() {
  if (counting || !window.dfMetrics?.canCount?.()) return;
  counting = true;
  const paths = new Set(['/', ...projects.map(p=>p.path)]);
  inject({
    mode:'production',
    beforeSend(event) {
      if (!window.dfMetrics.canCount() || event.type !== 'pageview') return null;
      const url = new URL(event.url, location.origin);
      if (url.origin !== location.origin || !paths.has(url.pathname)) return null;
      return {...event, url:url.origin + url.pathname};
    }
  });
}

startPageCounts();
window.addEventListener('df-preferences', startPageCounts);

const player=$('#player');
const direct = projects.find(p=>p.slug===document.body.dataset.filmSlug);
const home = {
  title: document.title, description: $('meta[name="description"]').content,
  path: '/', slug: ''
};
const modalState={p:direct};
function setLocation(p) {
  document.title=p.title;
  $('meta[name="description"]').content=p.description;
  $('link[rel="canonical"]').href=new URL(p.path,location.origin).href;
  window.dfMetrics?.view(p.slug);
}
function showMedia(p,frame) {
  const area=$('.theater');
  area.classList.toggle('portrait',!!p.portrait);
  if(frame==='compare') {
    area.innerHTML=television(false);
    wireCompare($('.compare',area));
  } else if(frame!==undefined) {
    area.innerHTML=`<img src="${asset(p.stills[frame])}" alt="${p.id==='dnd'?['Green screen','Television render','Final shot'][frame]:p.name+' still '+(frame+1)}">`;

  } else {
    area.innerHTML=mediaMarkup(p,true);
  }
  $$('[data-still]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.still==='play'?frame===undefined:b.dataset.still===String(frame))));
}

function openProject(p,fromHistory=false) {
  modalState.p=p;
  const set=$$('.entry:not([hidden])').map(b=>byId[b.dataset.play]);
  const choices = set.includes(p) ? set : projects;
  const next=choices[(choices.indexOf(p)+1)%choices.length];

  player.innerHTML=projectInner(p,next);
  player.dataset.filmSlug=p.slug;
  if (!fromHistory) {
    const action = player.open ? 'replaceState' : 'pushState';
    history[action]({film:p.id},'',p.path);
  }
  if(!player.open) player.showModal();
  setLocation(p);
  document.documentElement.classList.add('locked');
  player.scrollTop=0;
  $('.close',player).focus({preventScroll:true});
  showMedia(p);
}
player.addEventListener('error',e=>{
  if(!e.target.matches?.('.theater video'))return;
  const link=$('.external',player).cloneNode(true);
  link.className='fallback';
  e.target.replaceWith(link);
},true);

function setupPortfolio() {
  wireCompare($('.story .compare'), { cue:true });
  runPremiere();
  player.addEventListener('close',()=>{
    if(player.open) return;
    player.replaceChildren();
    delete player.dataset.filmSlug;
    document.documentElement.classList.remove('locked');
    if(history.state?.film) history.back();
  });
  addEventListener('popstate',()=>{
    if(history.state?.film && byId[history.state.film]){
      openProject(byId[history.state.film],true);
    }else if (modalState.p){
      if(player.open) player.close();
      modalState.p=null;
      setLocation(home);
    }
  });
  player.addEventListener('click',e=>{if(e.target===player)player.close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('.mobile-nav').hidden)toggleMenu(false)});
  if( ['#breakdown','#work','#contact'].includes(location.hash)) {
    const target=$(location.hash);
    const fragment=location.hash;
    // Settle the deep link after webfonts have established their final line metrics.
    document.fonts?.ready.then(()=>{
      if(location.hash===fragment) target.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  if(location.hash.startsWith('#film-')&&byId[location.hash.slice(6)]){
    const p=byId[location.hash.slice(6)];
    history.replaceState(null,'',location.pathname+location.search);
    openProject(p);
  }
}
if(!direct)setupPortfolio();

function toggleMenu(open) {
  const b=$('.nav-button');
  b.setAttribute('aria-expanded',String(open));
  b.innerHTML=icon(open?'close':'menu');
  $('.mobile-nav').hidden=!open;
  document.body.classList.toggle('nav-open',open);
}

async function copyToClipboard(b) {
  const k=b.dataset.copy;
  const t=k==='email'?contact.email:'+'+contact.tel;
  const status=$('.copy-status',b.closest('.invite,.send'));
  try {
    await navigator.clipboard.writeText(t);
    window.dfMetrics?.copy(k);
    b.innerHTML=icon('check');
    status.textContent=k==='email'?'Email copied':'Number copied';
  }catch {
    const sel=getSelection(), r=document.createRange();
    r.selectNodeContents(b.previousElementSibling.querySelector('small')||b.previousElementSibling);
    sel.removeAllRanges();sel.addRange(r);status.textContent='Select and copy';
  }
  clearTimeout(b.timer);
  b.timer=setTimeout(()=>{b.innerHTML=icon('copy');status.textContent='';},2300);
}

function select(button,attr) {
  $$('['+attr+']').forEach(b=>b.setAttribute('aria-pressed',b===button));
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!b) return;
  if(b.matches('.nav-button')) {toggleMenu($('.mobile-nav').hidden);return;}
  if(!direct && !$('.mobile-nav').hidden)toggleMenu(false);
  if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button>0)return;
  const {play,copy,filter,still}=b.dataset;
  if(!direct && b.matches('.close'))player.close();
  else if(still!==undefined)showMedia(modalState.p,still==='play'?undefined:still==='compare'?'compare':Number(still));
  else if(play && !direct && player.showModal) {
    e.preventDefault();
    openProject(byId[play]);
  }
  else if(copy) copyToClipboard(b);
  else if(filter){
    select(b,'data-filter');
    $$('.entry').forEach(el=>el.hidden=filter!=='all'&&filter!==el.dataset.kind);
  } else {return;
  }
});
