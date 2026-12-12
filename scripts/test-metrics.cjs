'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname,'../public/metrics.js'),'utf8');
const key = 'delta-film.analytics.v1', tag = 'G-1GELKJGLDG';
const host = 'https://delta-film.com';
const now = Date.now(), day = 86400000;
const stored = choice => JSON.stringify({choice,until:now+60*day});
function simulate({slug='',choice,origin=host,restricted=false,cookiesBlocked=false}={}) {
  const local = new Map(), cookies=[], scripts=[];
  if(choice) local.set(key,stored(choice));
  function element(tagName='div') {
    const listeners={};
    return {tagName:tagName.toUpperCase(),dataset:{},attrs:{},children:[],listeners,
      setAttribute(n,v){this.attrs[n]=v;},
      hasAttribute(n){return Object.hasOwn(this.attrs,n);},
      addEventListener(k,fn,capture=false){listeners[k]={fn,capture};},
      emit(k,data={}){listeners[k].fn(data);},
      appendChild(c){if(c.parentNode)c.parentNode.children=c.parentNode.children.filter(v=>v!==c);c.parentNode=this;this.children.push(c);return c;},
      closest(q){
        const targets=q.split(',');
        if(targets.includes(tagName)||targets.includes('#'+this.id))return this;
        return this.parentNode?.closest(q)||null;
      },
      contains(el){return el===this||this.children.some(c=>c.contains(el));},
      focus(){this.focused=true;}
    };
  }
  const window=element('window'), document=element('document');
  const settings=element('button'); settings.setAttribute('data-cookies','');
  document.body=element('body'); document.body.dataset.filmSlug=slug;
  document.head={appendChild:s=>scripts.push(s)};
  document.title=slug||'DELTA FILM';
  document.referrer='https://source.example/private-path?phone=1234567890';
  Object.defineProperty(document,'cookie',{
    get(){if(cookiesBlocked)throw new Error('blocked');return cookies.length ? 'other=three; _garden=flowers' : '_ga=one; _ga_1GELKJGLDG=two; other=three; _garden=flowers';},
    set(v){cookies.push(v);}
  });
  let notice,open=false, reloads=0;
  const player=element('dialog');player.id='player';
  const footer=element('footer'), header=element('header'), breakdown=element('section');breakdown.id='breakdown';
  document.querySelectorAll=q=>q==='[data-cookies]'?[settings]:[];
  document.querySelector=q=>(open && q==='dialog#player[open]')?player:null;
  document.createElement=name=>{
    const el=element(name);
    if(name==='aside')notice=el;
    return el;
  };
  const storage = {
    getItem(k){if(restricted)throw new Error('storage blocked');return local.get(k);},
    setItem(k,v){if(restricted)throw new Error('storage blocked');local.set(k,v);},
    removeItem(k){if(restricted)throw new Error('storage blocked');local.delete(k);}
  };
  const location={origin,search:'?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=test-123&utm_content=ann%40example.org&message=private-text#secret',
    reload(){reloads++;}};
  const ctx = vm.createContext({window,document,localStorage:storage,location,URL,URLSearchParams});
  vm.runInContext(source,ctx);
  function click(target){document.emit('click',{target});}
  function choose(choice){
    const button=notice.appendChild(element('button'));button.dataset.choice=choice;click(button);
  }
  function link(href,parent){
    const u=new URL(href), a=parent.appendChild(element('a'));
    a.href=href;a.protocol=u.protocol;a.hostname=u.hostname;click(a.appendChild(element('svg')));
  }
  function movie(parent){return parent.appendChild(element('video'));}
  function play(target){document.emit('playing',{target});}
  const commands=()=>Array.from(window.dataLayer||[],x=>Array.from(x));
  const events=k=>commands().filter(c=>c[0]==='event' && c[1]===k).map(c=>c[2]);
  const visit=s=>{document.title=s||'DELTA FILM';window.dfMetrics.view(s);};
  return {document,ctx,storage,window,location,scripts,cookies,local,notice,header,footer,player,settings,breakdown,commands,events,
    click,link,movie,play,choose,visit,copy:window.dfMetrics.copy,
    modal(on){open=on;},get reloads(){return reloads;}};
}

const pre=simulate();
assert(pre.notice.hidden); assert.equal(pre.notice.parentNode,undefined);
assert(pre.window.dfMetrics.canCount());
assert.equal(pre.settings.attrs['aria-expanded'],'false');
assert.match(pre.notice.innerHTML,/href="\/privacy.html"/);
assert.match(pre.notice.innerHTML,/Decline.*Allow/);
assert.equal(pre.window.dataLayer,undefined); assert.equal(pre.scripts.length,0);
pre.copy('email');pre.link('mailto:hello@delta-film.com?body=private-text',pre.header);
pre.modal(true);pre.visit('dnd-active');pre.play(pre.movie(pre.player));
assert(pre.notice.hidden);
assert.equal(pre.window.dataLayer,undefined);
pre.modal(false);pre.visit('');
assert(pre.notice.hidden);
pre.click(pre.settings);
assert(!pre.notice.hidden);
assert.equal(pre.notice.parentNode,pre.document.body);
pre.choose('decline');
assert(pre.notice.hidden);assert.equal(pre.settings.attrs['aria-expanded'],'false');assert.equal(pre.window.dfMetrics.canCount(),false);
assert.equal(pre.scripts.length,0);assert.equal(JSON.parse(pre.local.get(key)).choice,'decline');
assert.equal(pre.cookies.length,4);assert(pre.cookies.every(s=>s.startsWith('_ga=')||s.startsWith('_ga_')));
pre.click(pre.settings);assert(!pre.notice.hidden && pre.notice.focused);
pre.choose('allow');assert(pre.settings.focused && pre.notice.hidden);
assert.equal(pre.scripts.length,1);assert(pre.window.dfMetrics.canCount());
assert.equal(pre.scripts[0].src,'https://www.googletagmanager.com/gtm.js?id='+tag);
assert.equal(pre.scripts[0].referrerPolicy,'origin');
assert.equal(pre.commands().filter(c=>c[0]==='js').length,1);
assert.equal(pre.commands().filter(c=>c[0]==='config').length,0);
assert.equal(pre.events('page_view').length,0); // First page_view is the GA tag default.
assert.equal(pre.events('project_view').length,0); // Pre-consent route not replayed.
const [deny,allow,global]=pre.commands();
assert.equal(deny[2].analytics_storage,'denied');
assert.equal(allow[2].analytics_storage,'granted');
for(const cmd of [deny,allow]) for (const ad of ['ad_storage','ad_user_data','ad_personalization']) assert.equal(cmd[2][ad],'denied');
assert.equal(global[1].page_referrer,'https://source.example/');
assert.equal(global[1].page_location,host+'/?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=test-123');
assert.equal(global[1].cookie_expires,180*86400);
assert.equal(global[1].cookie_update,false);
assert.equal(global[1].allow_google_signals,false);
assert.equal(global[1].allow_ad_personalization_signals,false);
assert(Math.abs(JSON.parse(pre.local.get(key)).until-Date.now()-180*day)<5000);
pre.click(pre.settings);pre.choose('allow');pre.visit('');
assert.equal(pre.scripts.length,1); assert.equal(pre.events('page_view').length,0);
vm.runInContext(source,pre.ctx);assert.equal(pre.scripts.length,1);
console.log('PASS consent, no queued interactions, settings, 180-day expiry, ad opt-out, one GA loader.');

const direct=simulate({choice:'allow',slug:'dnd-active'});
assert.equal(direct.scripts.length,1);assert(direct.notice.hidden);
const fresh=simulate({slug:'lyubimka'});
assert(fresh.notice.hidden);assert.equal(fresh.scripts.length,0);
fresh.window.navigator={globalPrivacyControl:true};assert(!fresh.window.dfMetrics.canCount());
fresh.window.navigator={doNotTrack:'1'};assert(!fresh.window.dfMetrics.canCount());
assert(!simulate({choice:'decline'}).window.dfMetrics.canCount());
assert.equal(direct.events('page_view').length,0);
assert.equal(direct.events('project_view').length,1);
assert.equal(direct.events('project_view')[0].film_slug,'dnd-active');
assert(direct.events('project_view')[0].page_location.startsWith(host+'/work/dnd-active/?'));
direct.visit('dnd-active');direct.window.emit('pageshow',{persisted:true});
assert.equal(direct.events('project_view').length,1);
const late=simulate({slug:'dnd-active'});late.choose('allow');assert.equal(late.events('project_view').length,1);
assert.equal(late.events('page_view').length,0);
pre.visit('dnd-active');pre.visit('dnd-active');pre.visit('zippo-brown-eyes');pre.visit('');pre.visit('');
assert.deepEqual(pre.events('page_view').map(x=>x.page_location),[host+'/work/dnd-active/',host+'/work/zippo-brown-eyes/',host+'/']);
assert.deepEqual(pre.events('page_view').map(x=>x.page_referrer),[host+'/',host+'/work/dnd-active/',host+'/work/zippo-brown-eyes/']);
assert.deepEqual(pre.events('project_view').map(x=>x.film_slug),['dnd-active','zippo-karie-glaza']);
pre.visit('dnd-active');pre.visit('bad?token=private');pre.visit('phone-123456789');pre.visit(null);
assert.equal(pre.events('page_view').length,4);assert.equal(pre.events('project_view').length,3);
console.log('PASS default initial view + explicit SPA changes, direct/late consent, duplicate and slug validation.');

pre.link('mailto:hello@delta-film.com?body=private-text',pre.player);
pre.link('https://wa.me/84862659753?text=private-text',pre.player);
pre.link('https://www.instagram.com/dndactive.co/reel/private/',pre.player);
pre.copy('email');pre.copy('unknown');
assert.equal(pre.document.listeners.playing.capture,true);
const clip=pre.movie(pre.player);pre.play(clip);pre.play(clip);pre.play(pre.movie(pre.header));pre.play(pre.movie(pre.footer));
assert.deepEqual(pre.events('video_start').map(x=>x.film_slug),['dnd-active']);
pre.visit('');pre.play(pre.movie(pre.player));
assert.equal(pre.events('video_start').length,1);
pre.link('mailto:hello@delta-film.com',pre.header);pre.link('https://wa.me/84862659753',pre.footer);
pre.link('https://www.instagram.com/film.delta/',pre.footer);
pre.link('https://www.instagram.com/film.delta/reel/private/',pre.breakdown);
pre.link('https://www.instagram.com/film.delta/',pre.header);
pre.link('https://invalid.example/',pre.footer);
pre.copy('tel');pre.copy('whatsapp');
assert.deepEqual(pre.events('contact_click').map(x=>[x.cta_location,x.contact_channel,x.film_slug]),
  [['project','email','dnd-active'],['project','whatsapp','dnd-active'],['hero','email',undefined],['footer','whatsapp',undefined]]);
assert.deepEqual(pre.events('instagram_click').map(x=>x.cta_location),['project','footer','short_form','hero']);
assert.deepEqual(pre.events('contact_copy').map(x=>x.contact_channel),['email','whatsapp','whatsapp']);
assert(!/private|phone|84862659753|123456789|wa\.me|mailto:|@|secret|%40/.test(JSON.stringify(pre.window.dataLayer)));
console.log('PASS clean page/referrer/UTMs, channels, copy, Instagram, native project playback only.');

pre.click(pre.settings);pre.choose('decline');assert.equal(pre.reloads,1);
assert.equal(pre.window['ga-disable-'+tag],true);assert.equal(pre.commands().at(-1)[2].analytics_storage,'denied');
const n=pre.commands().length;pre.visit('dnd-active');pre.copy('email');pre.play(pre.movie(pre.player));assert.equal(pre.commands().length,n);
const local=simulate({choice:'allow',origin:'http://127.0.0.1'});local.visit('dnd-active');assert.equal(local.scripts.length,0);
const restricted=simulate({restricted:true,cookiesBlocked:true});restricted.choose('decline');assert.equal(restricted.scripts.length,0);
restricted.choose('allow');assert.equal(restricted.scripts.length,1);restricted.choose('decline');assert.equal(restricted.reloads,1);
const blocked=simulate({choice:'allow'});blocked.storage.setItem=blocked.storage.removeItem=()=>{throw Error('blocked');};
blocked.click(blocked.settings);blocked.choose('decline');assert.equal(blocked.reloads,0);assert(blocked.window['ga-disable-'+tag]);
const tabs=simulate();tabs.local.set(key,stored('allow'));tabs.window.emit('storage',{key});assert.equal(tabs.scripts.length,1);
tabs.local.set(key,JSON.stringify({choice:'allow',until:1}));tabs.window.emit('pageshow',{persisted:true});assert.equal(tabs.reloads,1);
assert.equal(tabs.window['ga-disable-'+tag],true);
console.log('PASS withdrawal, cookies, expiry, cross-tab, bfcache, private browsing, production-only gate.');
