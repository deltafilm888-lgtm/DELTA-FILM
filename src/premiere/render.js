import metadata from './metadata.json' with { type: 'json' };

const contact = {
  email: 'hello@delta-film.com',
  tel: '84862659753',
  displayTel: '+84 86 265 9753',
  instagram: 'https://www.instagram.com/film.delta/',
  breakdown: 'https://www.instagram.com/film.delta/reel/Dgp8wtPxUWT/'
};

const collection = [
  {
    id: 'eyes', name: 'Brown Eyes', client: 'ZippO', category: 'music',
    credit: 'Direction & editing', poster: 'horse', hero: 'eyes', time: '02:56',
    yt: 'ydKsxTYYnCE', reference: 'Brown Eyes by ZippO',
    detail: 'I directed and edited this video for ZippO. We shot the mountain and lakeside scenes on anamorphic lenses.',
    stills: ['eyes', 'horse', 'lake', 'tree', 'zippo', 'canyon', 'dinner', 'road']
  },
  {
    id: 'dnd', name: 'DND Active', category: 'commercial', kind: 'Instagram commercial',
    credit: 'Editing, VFX & 3D', poster: 'final', time: '01:08',
    src: '/assets/dnd.mp4', href: 'https://www.instagram.com/dndactive.co/reel/DgNcBoGyQkC/',
    reference: 'the DND Active campaign',
    detail: 'For this retro infomercial, I put a cyclist inside a 3D television, broke the screen and cut straight into the product pitch.',
    stills: ['plate', 'crt', 'final']
  },
  {
    id: 'doberman', name: 'Doberman', client: 'ZippO, Agape & RUNA', category: 'music',
    credit: 'Music video', poster: 'doberman-b', yt: 'j6uFFQCs7iE',
    reference: 'Doberman by ZippO, Agape and RUNA',
    detail: 'An evening shoot with dancers for ZippO, Agape and RUNA, filmed on Blackmagic.'
  },
  {
    id: 'pushka', name: 'Pushka', client: 'alyona alyona', category: 'music',
    credit: 'Direction & editing', poster: 'pushka-a', yt: '7sYUZEPIb2E',
    reference: 'Pushka by alyona alyona',
    detail: 'I directed and edited the music video for alyona alyona’s single “Pushka”.'
  },
  {
    id: 'sberbank', name: 'Sberbank', category: 'commercial', credit: 'Direction & editing', poster: 'sberbank-b',
    yt: 'FP5Awwf0tZI', reference: 'the Sberbank commercial',
    detail: 'I directed and edited the romantic version of NILETTO’s “Lyubimka” for Sberbank’s Visa youth card campaign.'
  },
  {
    id: 'niletto', name: 'Lyubimka', client: 'NILETTO', category: 'music',
    credit: 'Direction & editing', poster: 'niletto-heart', time:'03:11', yt: 'xSgT4ZtT5M0', reference: 'Lyubimka by NILETTO',
    detail: 'I directed and edited this performance video for NILETTO’s single “Lyubimka”.'
  },
  {
    id: 'mts', name: 'Tariff X', client: 'MTS', category: 'commercial', credit: 'Direction', poster: 'mts-a', src:'/assets/mts-ad.mp4', time:'00:30',
    yt: 'eW0yDDRXTP4', reference: 'Tariff X for MTS',
    detail: 'I directed this MTS commercial featuring Big Baby Tape.'
  },
  {
    id: 'chbd', name: 'What Happened Next?', client: 'CHBD', category: 'intro',
    credit: 'Creative direction, visual identity & intro', poster: 'chbd-c', src:'/assets/hq-chbd-intro.mp4', time:'00:17', yt: 'IINnt0YfCuQ',
    reference: 'the intro for ЧБД',
    detail: 'I created the intro for ЧБД. Each host gets a different mix of live action, animation and collage.'
  },
  {
    id: 'brutal', name: 'Feel Ya', client: 'BRUTALBOIS', category: 'music', credit: 'Direction',
    poster: 'brutal-a', yt: 'XApdT38qQwY', reference: 'Feel Ya by BRUTALBOIS',
    detail: 'I directed BRUTALBOIS on the golf course and by the pool for Feel Ya.'
  },
  {
    id: 'kalush', name: 'Ne Marynui', client: 'KALUSH', category: 'music', credit: 'Direction & editing',
    poster: 'kalush', yt: 'AqG2pkbRgr8', reference: 'Ne Marynui by KALUSH',
    detail: 'I directed and edited KALUSH’s debut music video, filmed on the streets of their hometown.'
  },
  {
    id: 'kozak', name: 'Normalno', client: 'KOZAK SIROMAHA', category: 'music', credit: 'Direction & editing',
    poster: 'kozak-c', yt: 'CiK7yj5IN60', reference: 'Normalno by KOZAK SIROMAHA',
    detail: 'I directed and edited this video for KOZAK SIROMAHA. The production paired an ARRI Alexa with vintage lenses.'
  },
  {
    id: 'ai', name: 'AI animation', category: 'short', credit: 'Personal project',
    poster: 'ai', src: '/short-form/ai-animation.mp4', href: 'https://vimeo.com/1252889217', time: '00:26',
    reference: 'your AI animation',
    detail: 'A personal short exploring character animation and dialogue with AI-generated voices.'
  }
];

collection.push({
  id:'la',name:'Shot in Los Angeles',category:'music',kind:'Editing, Color',
  format:'Music video excerpt',credit:'Editing, Color',time:'00:34',
  poster:'la-b',src:'/assets/la-cut.mp4',href:'https://vimeo.com/1245105719',
  reference:'your edit and color work on Shot in Los Angeles',
  detail:'A 34-second cut from a music video shot in Los Angeles. I edited and graded the drive through Beverly Hills and the sunset scenes on the coast.'
});


for (const film of collection) {
  Object.assign(film, metadata[film.id]);
  film.path = '/work/' + film.slug + '/';
}
const byId = Object.fromEntries(collection.map(p => [p.id, p]));
const kinds = { music: 'Music video', commercial: 'Commercial', intro: 'Intro', short: 'Short film' };
const premiere = ['eyes','mts','chbd','niletto'].map(id => byId[id]);
const projects = ['niletto','chbd','mts','sberbank','la','eyes','dnd','pushka','kalush','kozak','doberman','brutal','ai'].map(id=>byId[id]);

const featured = premiere;
const brand = '<img class="fd" src="/assets/fd.svg" width="50" height="42" alt="">';
const icons = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  wa: '<path d="M21.6 11.8a9.6 9.6 0 0 1-14.2 8.4l-5.3 1.4 1.4-5.1a9.6 9.6 0 1 1 18.1-4.7Z"/><path fill="currentColor" stroke="none" d="M9.1 6.8c-.3-.6-1-.5-1.3-.5-.6 0-1.9 1.2-1.9 2.7 0 1.7 1.4 3.6 2.9 5.1 1.6 1.8 4 3.2 6.2 3.3 1.4.1 2.8-.9 2.9-2.4 0-.4 0-.6-.4-.8l-2.5-1.3c-.3-.1-.6-.1-.8.2l-1.1 1.3c-.2.2-.5.1-.8 0a9.4 9.4 0 0 1-3.5-3.3c-.2-.4-.1-.6.1-.8l.9-1c.2-.3.2-.4.1-.8Z"/>',
  ig: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.7"/><circle cx="12" cy="12" r="4.45"/><circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none"/>',
  grid: '<path fill="currentColor" stroke="none" d="M2 2h8.5v8.5H2zM13.5 2H22v8.5h-8.5zM2 13.5h8.5V22H2zM13.5 13.5H22V22h-8.5z"/>',
  list: '<path d="M2 4h20M2 12h20M2 20h20" stroke-linecap="square" stroke-width="2.4"/>',
  play: '<path fill="currentColor" stroke="none" d="M6 3.6q0-1.4 1.25-.72l13.2 8.28q1.2.84 0 1.68l-13.2 8.28Q6 21.8 6 20.4Z"/>',
  close: '<path d="M4 4l16 16M20 4 4 20"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5v-.2A1.8 1.8 0 0 0 13.2 3H5a2 2 0 0 0-2 2v8.2A1.8 1.8 0 0 0 4.8 15H5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  slide: '<path d="M7 7v10M12 5v14M17 7v10" stroke-width="2.2"/>',
  menu: '<path d="M2 8h20M2 16h20" stroke-width="2"/>',
  still: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 16 6-6 6 6 3-3 5 5"/><circle cx="16.5" cy="8.5" r="1" fill="currentColor"/>'
};
const icon = id => `<svg aria-hidden="true" class="icon i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8">${icons[id]}</svg>`;
const escape = v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const asset = slug=>`/assets/${slug}.webp`;
const opt = 'target="_blank" rel="noopener noreferrer"';
const ig = (label='Instagram', href=contact.instagram) => `<a class="ig link" href="${href}" ${opt}>${icon('ig')}<span>${label}</span></a>`;
const titleOf = p => p.client ? `${p.client} / ${p.name}` : p.name;

function channels(p) {
  const subject = p ? 'Project enquiry / '+p.name : 'New project enquiry';
  const hello = p ? `Hi Artem, I saw ${p.reference}. Could we talk about a project with a similar feel?` : 'Hi Artem, I’d like to discuss a video project. Are you available?';
  const body = hello + '\r\n\r\n';
  return {
    email: `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}`,
    whatsapp: `https://wa.me/${contact.tel}?text=${encodeURIComponent(hello)}`
  };
}
function contactPair(p) {
  const c=channels(p);
  return `<div class="reach">
    <a class="wa link" href="${c.whatsapp}" ${opt}>${icon('wa')}WhatsApp</a>
    <a class="mail" href="${c.email}">${icon('mail')}<span>Email<span class="long"> Artem</span></span></a>
  </div>`;
}
function copy(which) {
  const label=which==='email'?'email address':'WhatsApp number';
  return `<button class="copy" data-copy="${which}" aria-label="Copy ${label}" title="Copy ${label}">${icon('copy')}</button>`;
}
function television(lower) {
  const uid=lower?'spot':'player', start=51;
  return `<div class="compare television" style="--seam:${start}%;--split:0.51">
    <svg class="base" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cyclist on the original green screen">
      <defs>
        <linearGradient id="wall-${uid}" x2="0" y2="1">
          <stop stop-color="#778e77"/><stop offset=".32" stop-color="#839981"/>
          <stop offset=".45" stop-color="#809580"/><stop offset=".54" stop-color="#798f7a"/>
          <stop offset=".60" stop-color="#7d927c"/><stop offset=".62" stop-color="#869982"/><stop offset=".645" stop-color="#8e9f89"/>
          <stop offset=".71" stop-color="#96a38e"/><stop offset="1" stop-color="#788b77"/>
        </linearGradient>
        <radialGradient id="vignette-${uid}" cx=".49" cy=".53" r=".57">
          <stop offset=".17" stop-color="#193b23" stop-opacity="0"/>
          <stop offset="1" stop-color="#193b23" stop-opacity=".23"/>
        </radialGradient>
        <linearGradient id="soft-x-${uid}"><stop stop-color="white" stop-opacity="0"/><stop offset=".08" stop-color="white"/><stop offset=".89" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
        <linearGradient id="soft-y-${uid}" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".14" stop-color="white"/><stop offset=".919" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
        <mask id="edges-${uid}"><rect width="648" height="1152" fill="url(#soft-x-${uid})"/></mask>
        <mask id="falloff-${uid}"><rect y="21" width="648" height="1065" fill="url(#soft-y-${uid})"/></mask>
      </defs>
      <g class="green-plate">
        <rect width="1080" height="1920" fill="url(#wall-${uid})"/>
        <rect width="1080" height="1920" fill="url(#vignette-${uid})"/>
        <g transform="matrix(.366 .043 .001 .379 400 831)" mask="url(#edges-${uid})">
          <image href="${asset('plate')}" width="648" height="1152" mask="url(#falloff-${uid})"/>
        </g>
      </g>
    </svg>
    <img class="master" alt="Final composite of the cyclist on a pink television" src="${asset('final')}" decoding="async" ${lower?'fetchpriority="low"':'fetchpriority="high"'}>
    <span class="seam"><span class="knob"><svg aria-hidden="true" viewBox="0 0 32 20"><path d="M9 4 3 10 9 16M23 4 29 10 23 16" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.9"/></svg></span></span>
    <span class="compare-label l">Final</span><span class="compare-label r">Green screen</span>
    <input type="range" value="${start}" min="0" max="100" step="1" aria-label="Compare the final ad with the green screen take" aria-valuetext="51% final, 49% green screen">
  </div>`;
}
function lineArrow(up=false){
  return `<svg class="shaft" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M0 12H38M27 1l11 11-11 11"/></svg>`;
}
function outward() {
  return '<svg class="outward" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 14 14 2M2 2h12v12"/></svg>';
}
function arcTop(){
  const c=channels();
  return `<header class="arc-top">
    <a class="a-brand" href="#top" aria-label="Delta Film home">${brand}<span class="studio-name">DELTA FILM</span></a>
    <nav aria-label="Site">
      <a class="link" href="#breakdown">VFX breakdown</a>
      <a class="link" href="#work">Works</a>
      <a class="link" href="#contact">About</a>
    </nav>
    <div class="direct">
      <a class="ig-arc" href="${contact.instagram}" aria-label="Instagram @film.delta" ${opt}>${icon('ig')}</a>
      <a class="wa-arc link" href="${c.whatsapp}" ${opt}>WhatsApp ${outward()}</a>
      <a class="em-arc link" href="${c.email}">Email ${outward()}</a>
      <button class="nav-button" aria-controls="mobile-links" aria-expanded="false" aria-label="Menu">${icon('menu')}</button>
    </div>
  </header>
  <nav class="mobile-nav" id="mobile-links" hidden><a href="#breakdown">VFX breakdown</a><a href="#work">Works</a><a href="#contact">About</a>${ig('@film.delta')}</nav>`;
}
function triptych(p){
  return `<span class="triptych${p.portrait?' portraits':''}" aria-hidden="true">${framesByFilm[p.id].map((s,i)=>`<span class="frame-cut shot-${s}"><img loading="lazy" fetchpriority="low" decoding="async" alt="" src="${asset(s)}"></span>`).join('')}</span>`;
}
function arcIndex() {
 const filters = [['all','All'],['music','Music videos'],['commercial','Commercials'],['intro','Intro'],['short','Shorts']];
 return `<section id="work" class="arc-index" aria-label="Works">
   <div class="index-lead"><h2><em>Works</em></h2>
     <div class="filters" role="group" aria-label="Filter films">${filters.map(([kind,label],i)=>`<button data-filter="${kind}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
   </div>
   <div class="arc-list">${projects.map((p,i)=>`<a href="${p.path}" data-play="${p.id}" class="entry strip" data-kind="${p.category}" aria-label="View ${escape(titleOf(p))}">

     <span class="strip-name"><strong>${p.name}</strong><span>${p.client?p.client+' / ':''}${p.kind||kinds[p.category]}</span></span>
     ${triptych(p)}<span class="to-film">${outward()}</span>
   </a>`).join('')}</div>
 </section>`;
}
function arcBreakdown(){
 return `<section id="breakdown" class="story feature-case" aria-label="DND Active breakdown">
    <div class="story-text"><p class="a-kicker">VFX breakdown</p>
      <h2>DND<br> <em>Active</em></h2>
      <p class="a-skills">Editing, visual effects &amp; 3D</p>
      <p class="a-note">Drag the divider to compare the final shot with the original green screen take.</p>
      <div class="case-actions"><button data-play="dnd">${icon('play')} Play ad <small>01:08</small></button>
      <a href="${contact.breakdown}" ${opt} class="link">Watch breakdown ${outward()}</a></div>
    </div>
    ${television(true)}
 </section>`
}
function arcFooter(){
 const c=channels();
 return `<footer id="contact" class="endroll" aria-label="About Artem Sambura">
    <div class="sign-off">
      <span class="fd-window" aria-hidden="true"><img loading="lazy" alt="" src="${asset('road')}"></span>
      <div><strong>Artem Sambura</strong><p><span>I direct and edit commercials and music videos.</span> <span>Blending live action with visual effects and 3D.</span> <span>Creating viral social media content.</span></p></div>
    </div>
    <div class="invite"><h2>Start a <em>project</em></h2>
      <p>Send me a brief or a reference and your deadline.</p>
      <div class="contact-line"><a href="${c.email}">${contact.email}${outward()}</a>${copy('email')}</div>
      <div class="contact-line"><a href="${c.whatsapp}" ${opt}>WhatsApp ${outward()} <small>${contact.displayTel}</small></a>${copy('tel')}</div>
      <span class="copy-status" role="status"></span>
    </div>
    <div class="foot"><a class="link" href="#top">Back to top ↑</a>${ig('@film.delta')}</div>
  </footer>`
}
const framesByFilm = {
 eyes:['horse','lake','tree'], la:['la-canopy','la-b','la-guitar'],
 dnd:['dnd-honey','dnd-ring','dnd-blue','dnd-order','final','dnd-tags','dnd-perfume','dnd-camel','dnd-cotton'],
 chbd:['chbd-a','chbd-b','chbd-c'], mts:['mts-a','mts-b','mts-c'],
 sberbank:['sberbank-a','sberbank-b','sberbank-c'], doberman:['doberman-a','doberman-b','doberman-c'],
 pushka:['pushka-a','pushka-b','pushka-c'], niletto:['niletto-heart','niletto-b','niletto-a'],
 brutal:['brutal-a','brutal-b','brutal-c'], kalush:['kalush-1','kalush','kalush-c'],
 kozak:['kozak-a','kozak-b','kozak-c'], ai:['ai-1','ai-skate','ai-close','ai-tickets','ai-2','ai-bar','ai-rail','ai-crowd','ai-title']
};
for (const p of projects) {
 if(p.id==='dnd'||p.id==='ai')p.portrait=true;
 if(!p.stills)p.stills=framesByFilm[p.id];
 if(new Set(framesByFilm[p.id]).size!==(p.portrait?9:3))throw Error('Incomplete frame selection: '+p.id);
}
const covers = {
 eyes:{title:'Brown <em>Eyes</em>',line:'ZippO / Music video',action:'Play film',thumb:'eyes-sm',wide:'hq-eyes-wide',phone:'hq-eyes-phone'},
 mts:{title:'Tariff <em>X</em>',line:'MTS / Commercial',action:'Play ad',thumb:'mts-thumb',wide:'quick-mts-wide',phone:'quick-mts-phone'},
 chbd:{title:'CHBD',line:'What Happened Next? / Intro',action:'Play intro',thumb:'chbd-thumb',wide:'hq-chbd-wide',phone:'hq-chbd-phone'},
 niletto:{title:'<em>Lyubimka</em>',line:'NILETTO / Music video',action:'Play film',thumb:'niletto-thumb',wide:'quick-niletto-wide',phone:'quick-niletto-phone'}
};
const films=featured.map(p=>covers[p.id]);

function heroLabel(i) {
  const film=films[i], p=featured[i];
  return `<p>${film.line}</p><h1>${film.title}</h1><a href="${p.path}" data-play="${p.id}">${icon('play')} ${film.action}${p.time?`<small>${p.time}</small>`:''}</a>`;
}
function opening() {
 return `<section class="front full-shot" data-film="eyes" aria-label="Featured films" aria-roledescription="carousel">
   <div class="cinema-under" aria-hidden="true">
     <div class="exposure current" data-initial>
       <picture><source media="(max-aspect-ratio: 9/10)" srcset="${asset(films[0].phone)}">
       <img class="art-eyes" alt="" src="${asset(films[0].wide)}" fetchpriority="high" draggable="false"></picture>
     </div>
   </div>
   <button class="entire" data-play="eyes" aria-label="Play Brown Eyes" tabindex="-1"></button>
   <div class="serif-set" aria-live="polite" aria-atomic="true">${heroLabel(0)}</div>
   <div class="movie-desk">
     <button class="pause" aria-label="Pause preview"><span></span><span></span></button>
     <div class="movie-roll">${featured.map((p,i)=>`<button aria-label="Show ${p.name}" data-pick="${i}" aria-pressed="${i===0}"><img src="${asset(films[i].thumb)}" draggable="false" alt=""><span>${p.id==='chbd'?'CHBD':p.name}</span></button>`).join('')}</div>
     <div class="reel-steps"><button aria-label="Previous film" data-step="-1">${lineArrow()}</button><button aria-label="Next film" data-step="1">${lineArrow()}</button></div>
   </div>
 </section>`;
}

const preferences = `<div class="preferences"><a class="link" href="/privacy.html">Privacy</a><button data-cookies>Analytics settings</button></div>`;

export function page() {
  return `<div id="top"></div>${arcTop()}<main>${opening()}${arcBreakdown()}${arcIndex()}</main>${arcFooter()}${preferences}
    <dialog id="player" aria-labelledby="film-title"></dialog>`;
}

export function embed(p) {
  return 'https://www.youtube-nocookie.com/embed/' + p.yt + '?playsinline=1&rel=0';
}

export function mediaMarkup(p, autoplay=false) {
  return p.src
    ? `<video controls playsinline ${autoplay?'autoplay ':''}preload="metadata" poster="${asset(p.poster)}" src="${p.src}" aria-label="${escape(titleOf(p))}"></video>`
    : `<iframe title="${escape(titleOf(p))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen src="${escape(embed(p))}${autoplay?'&amp;autoplay=1':''}"></iframe>`;
}
function external(p) {
  const name = p.yt?'YouTube':p.id==='dnd'?'Instagram':'Vimeo';
  return `<a class="external" href="${p.href||'https://www.youtube.com/watch?v='+p.yt}" ${opt}>${p.id==='dnd'?'Original on':p.id==='chbd'?'Full episode on':'Watch on'} ${name}</a>`;
}

export function projectInner(p, next, standalone=false) {
  const heading = standalone ? 'h1' : 'h2';
  return `<div class="dialog-inner">
    <div class="dialog-top">
      <a class="identity" href="/">${brand}<span>DELTA FILM</span></a>
      ${next===p?'':`<a href="${next.path}" class="next link" data-play="${next.id}">Next project<span> / ${next.name}</span></a>`}
      ${standalone ? `<a class="close" href="/#work" aria-label="Back to Works">${icon('close')}</a>` : `<button class="close" aria-label="Close project" autofocus>${icon('close')}</button>`}
    </div>
    <div class="dialog-layout ${p.portrait?'vertical':''}">
      <section class="viewing">
       <div class="theater${p.portrait?' portrait':''}">${standalone?mediaMarkup(p):''}</div>
       ${p.stills ? `<div class="stills" role="group" aria-label="Film and stills">
         <button data-still="play" aria-pressed="true" aria-label="Play video">${icon('play')}</button>
         ${p.stills.map((s,i)=>`<button data-still="${i}" aria-pressed="false" aria-label="${p.id==='dnd'?['Green screen','3D render','Final composite'][i]:'Still '+(i+1)}"><img alt="${s===p.poster?escape(p.alt):''}" src="${asset(s)}"></button>`).join('')}
       </div>`:''}
       ${p.id==='dnd'?`<button class="compare-switch" data-still="compare">${icon('slide')}Compare final and green screen</button>`:''}
      </section>
      <div class="info">
        <p class="eyebrow">${p.client ? p.client+' / ':''}${p.format||p.kind||kinds[p.category]}</p>
        <${heading} id="film-title">${p.name}</${heading}>
        <p class="credit">${p.credit}</p>
        <p class="desc">${p.detail}</p>
        <div class="info-links">${external(p)}${p.id==='dnd'?ig('VFX breakdown',contact.breakdown):''}</div>
        <div class="send"><strong>Have a similar project?</strong>${contactPair(p)}
          <div class="copy-email"><span>${contact.email}</span>${copy('email')}<span class="copy-status" role="status"></span></div>
        </div>
      </div>
    </div>
  </div>`;
}

export function watchPage(p) {
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  return `<main id="player" class="standalone">${projectInner(p,next,true)}</main>
    <footer class="watch-foot"><a href="/#work">All works</a><a href="/#contact">About Artem Sambura</a>${ig('@film.delta')}</footer>${preferences}`;
}

export { byId, contact, asset, featured, films, projects, television, heroLabel, titleOf, icon, escape };
