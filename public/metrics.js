/* DELTA FILM. Load after the static markup, before the portfolio router. */
(() => {
  'use strict';
  if (window.dfMetrics) return;
  const origin = 'https://delta-film.com';
  const tag = 'G-1GELKJGLDG';
  const key = 'delta-film.analytics.v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  const adsOff = { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' };
  const isSlug = value => typeof value === 'string' &&
    /^[a-z][a-z0-9-]{0,79}$/.test(value) && !/\d{7}/.test(value);
  const initial = document.body.dataset.filmSlug;
  let current = isSlug(initial) ? initial : '';
  let running = false, initialized = false, editButton = null, route = null;
  let choiceNow = preference();
  const watched = new WeakSet();
  // Preserve the original reporting ID without changing the public URL.
  function filmID() {
    return ['brown-eyes','zippo-brown-eyes'].includes(current) ? 'zippo-karie-glaza' : current;
  }

  function preference() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved?.until > Date.now() && ['allow','decline'].includes(saved.choice)) return saved.choice;
    } catch { /* Storage can be restricted. */ }
    return null;
  }
  function page(previous) {
    const url = new URL(current ? '/work/' + current + '/' : '/', origin);
    let referrer = '';
    if (!previous) {
      // Discard fragments, arbitrary parameters, enquiry text and referring paths.
      const params = new URLSearchParams(location.search);
      for (const name of ['utm_source','utm_medium','utm_campaign','utm_content']) {
        const value = params.get(name);
        if (value && /^[a-z][a-z0-9._-]{0,63}$/i.test(value) && !/\d{7}/.test(value)) {
          url.searchParams.set(name,value);
        }
      }
      try {
        const source = new URL(document.referrer);
        if (['http:', 'https:'].includes(source.protocol)) referrer = source.origin + '/';
      } catch { /* Direct visit. */ }
    } else {
      referrer = previous.page_location.split('?')[0];
    }
    return { page_location:url.href, page_referrer:referrer, page_title:document.title };
  }

  function track(name, data) {
    if (running) window.gtag('event', name, { ...route, ...data });
  }
  function start() {
    if (running || location.origin !== origin) return;
    running = true;
    window['ga-disable-' + tag] = false;
    route = page(null);
    const first = !initialized;
    if (first) {
      initialized = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { ...adsOff, analytics_storage:'denied' });
    }
    window.gtag('consent', 'update', { ...adsOff, analytics_storage:'granted' });
    window.gtag('set', {
      ...route, allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_expires:lifetime/1000, cookie_update:false
    });
    if (first) {
      // The Google tag sends the initial page_view. History measurement is
      // disabled on this GA4 stream. Send only subsequent SPA views below.
      window.gtag('js', new Date());
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'origin';
      script.src = 'https://www.googletagmanager.com/gtm.js?id=' + tag;
      document.head.appendChild(script);
    } else {
      track('page_view');
    }
    if (current) track('project_view', { film_slug:filmID() });
  }
  function stop() {
    const active = running;
    if (active) {
      running = false;
      window['ga-disable-' + tag] = true;
      window.gtag('consent','update',{ ...adsOff, analytics_storage:'denied' });
      route = null;
    }
    try {
      for (const part of document.cookie.split(';')) {
        const name = part.trim().split('=')[0];
        if (/^_ga(?:_[\w-]+)?$/.test(name)) {
          for (const suffix of ['', '; Domain=delta-film.com']) {
            document.cookie = name + '=; Path=/; Max-Age=0' + suffix;
          }
        }
      }
    } catch { /* Cookies can be disabled too. */ }
    // Unload the external tag on withdrawal. Avoid restoring a stale opt-in
    // on a browser which refused both removal and replacement of the key.
    if (active && preference() !== 'allow') location.reload();
  }

  const notice = document.createElement('aside');
  notice.id = 'df-consent';
  notice.hidden = true;
  notice.tabIndex = -1;
  notice.setAttribute('aria-label', 'Analytics preferences');
  notice.innerHTML = '<p>Vercel counts page views without cookies. Allow Google Analytics cookies for project views, plays and contact clicks? <a href="/privacy.html">Details</a></p>' +
    '<div><button type="button" data-choice="decline">Decline all</button><button type="button" data-choice="allow">Allow</button></div>';

  // Only show these controls when the visitor asks for them in the footer.
  function panel(show) {
    notice.hidden = !show;
    if (show && !notice.parentNode) document.body.appendChild(notice);
    for (const button of document.querySelectorAll('[data-cookies]')) {
      button.setAttribute('aria-controls',notice.id);
      button.setAttribute('aria-expanded',String(show));
    }
  }
  function sync() {
    const choice = preference();
    editButton = null;
    choiceNow = choice;
    panel(false);
    window.dispatchEvent?.(new Event('df-preferences'));
    if (choice === 'allow') start();
    else stop();
  }
  function save(choice) {
    if (choice !== 'allow' && choice !== 'decline') return;
    choiceNow = choice;
    try {
      localStorage.setItem(key, JSON.stringify({choice, until:Date.now()+lifetime}));
    } catch {
      try { localStorage.removeItem(key); } catch { /* Keep choice in this tab. */ }
    }
    panel(false);
    editButton?.focus({preventScroll:true});
    editButton = null;
    window.dispatchEvent?.(new Event('df-preferences'));
    if (choice === 'allow') start();
    else stop();
  }

  function view(slug) {
    if ((slug !== '' && !isSlug(slug)) || slug === current) return;
    current = slug;
    editButton = null;
    if (!notice.hidden) panel(false);
    if (!running) return;
    route = page(route);
    window.gtag('set',route);
    track('page_view');
    if (slug) track('project_view', { film_slug:filmID() });
  }
  function copy(which) {
    const channel = which === 'email' ? 'email' : ['tel','whatsapp'].includes(which) ? 'whatsapp' : '';
    if (!channel) return;
    track('contact_copy', { contact_channel:channel, cta_location:current?'project':'footer',
      ...(current ? {film_slug:filmID()} : {}) });
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('a,button');
    if (!target) return;
    if (target.hasAttribute('data-cookies')) {
      if (!notice.hidden) {
        panel(false);
        editButton = null;
        return;
      }
      editButton = target;
      panel(true);
      notice.focus();
      return;
    }
    if (notice.contains(target) && target.dataset.choice) {
      save(target.dataset.choice);
      return;
    }
    if (!running || !target.href) return;
    const inProject = current && target.closest('#player');
    const position = inProject ? 'project' : target.closest('footer,#contact,.endroll') ? 'footer' :
      target.closest('#breakdown,.feature-case') ? 'short_form' : 'hero';
    const params = {cta_location:position, ...(inProject ? {film_slug:filmID()} : {})};
    if (target.protocol === 'mailto:') {
      track('contact_click', {...params,contact_channel:'email'});
    } else if (target.hostname === 'wa.me' || target.hostname === 'api.whatsapp.com') {
      track('contact_click', {...params,contact_channel:'whatsapp'});
    } else if (target.hostname === 'www.instagram.com' || target.hostname === 'instagram.com') {
      track('instagram_click', params);
    }
  });
  // "playing" does not bubble. Only the actual project media counts,
  // excluding the looping cover previews and the animated FD logo.
  document.addEventListener('playing', event => {
    const video = event.target;
    if (!running || !current || video.tagName !== 'VIDEO' || !video.closest('#player') || watched.has(video)) return;
    watched.add(video);
    track('video_start', {film_slug:filmID()});
  },true);
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) sync(); });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  // Respect opt-outs, including choices made on earlier versions of the site.
  const canCount = () => location.origin === origin && choiceNow !== 'decline' &&
    !window.navigator?.globalPrivacyControl && window.navigator?.doNotTrack !== '1';
  window.dfMetrics = Object.freeze({view,copy,canCount});
  sync();
})();
