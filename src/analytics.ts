// Consent is stored on this device. Only the canonical production host loads Google.
const tag = 'G-1GELKJGLDG';
const origin = 'https://delta-film.com';
export const preferenceKey = 'delta-film.analytics.v1';
const lifetime = 180 * 24 * 60 * 60 * 1000;
type Choice = 'allow' | 'decline';
type Channel = 'email' | 'whatsapp';
type Interaction =
  | ['contact_click' | 'contact_copy', { contact_channel: Channel; cta_location: 'hero'|'project'|'footer'; film_slug?: string }]
  | ['project_view' | 'video_start', { film_slug: string }]
  | ['instagram_click', { cta_location: 'footer' | 'short_form' }];
declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function preference(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
    if (saved?.until > Date.now() && (saved.choice === 'allow' || saved.choice === 'decline')) return saved.choice;
  } catch { /* Private browsing can restrict storage. */ }
  return null;
}
let running = false;
function start() {
  if (running || location.origin !== origin) return;
  running = true;
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function(..._args: unknown[]) { window.dataLayer!.push(arguments); };
  const adsOff = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
  gtag('consent', 'default', {...adsOff, analytics_storage:'denied'});
  gtag('consent', 'update', {...adsOff, analytics_storage:'granted'});
  // Don't pass enquiry links, free-form URL parameters, fragments, or referrer paths.
  const page = new URL('/',origin);
  const params = new URLSearchParams(location.search);
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_content']) {
    const value = params.get(key);
    if (value && /^[a-z][a-z0-9._-]{0,63}$/i.test(value) && !/\d{7}/.test(value)) page.searchParams.set(key,value);
  }
  let referrer = '';
  try {
    const url = new URL(document.referrer);
    if (['http:', 'https:'].includes(url.protocol)) referrer = url.origin + '/';
  } catch { /* direct visit */ }
  gtag('set', {
    page_location:page.href, page_referrer:referrer, allow_google_signals:false,
    allow_ad_personalization_signals:false, cookie_expires:lifetime/1000, cookie_update:false
  });
  gtag('js', new Date());
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'origin';
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + tag;
  document.head.appendChild(script);
}

function stop() {
  if (running) {
    running = false;
    window['ga-disable-' + tag] = true;
    window.gtag?.('consent','update',{analytics_storage:'denied'});
  }
  try {
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0];
      if (!/^_ga(?:_[\w-]+)?$/.test(name)) continue;
      for (const suffix of ['', '; Domain=delta-film.com']) {
        document.cookie = name + '=; Path=/; Max-Age=0' + suffix;
      }
    }
  } catch { /* Cookie access can also be disabled by the browser. */ }
}

export function applyChoice(choice: Choice | null) {
  if (choice === 'allow') {
    window['ga-disable-' + tag] = false;
    start();
  } else {
    const wasRunning = running;
    stop();
    // Unload the third-party script, even if the visitor has cookies disabled.
    if (wasRunning && preference() !== 'allow') location.reload();
  }
}

export function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(preferenceKey,JSON.stringify({choice,until:Date.now()+lifetime}));
  } catch {
    try { localStorage.removeItem(preferenceKey); } catch { /* Storage unavailable. */ }
  }
  applyChoice(choice);
}

export function track(...[name,params]: Interaction) {
  if (running) window.gtag?.('event', name, params);
}
