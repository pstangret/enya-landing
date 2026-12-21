/* ENYA landing page script. Fill in CONFIG before going live. */
const CONFIG = {
  webUrl: 'https://enya-app.com/', // web version of the game (production, decision 976)
  appStoreUrl: '', // App Store listing. Empty = button hidden (no dead links, decision 975 e)
  playUrl: '', // Google Play listing. Empty = button hidden
  contactEmail: 'kontakt@enya-app.com', // partner form opens a pre-filled e-mail (no server, decision 975 e)
  festive: true, // Christmas strip and hero photo. Set to false after 31 January 2027 (pilot extended).
};

const EN = {
  navLabel: 'Navigation',
  navMobLabel: 'Mobile menu',
  stripLabel: 'Pilot',
  dockLabel: 'Quick start',
  footLabel: 'Footer',
  pillarsLabel: 'What ENYA gives you',
  qrAlt: 'QR code: ENYA in your phone browser',
  pilotBar: 'Christmas quests in 6 Polish cities. 1 December to 31 January.',
  pilotMore: 'Pilot details',
  nav1: 'How it works',
  nav2: 'Pilot',
  nav3: 'Cities',
  nav4: 'For partners',
  nav5: 'FAQ',
  play: 'Play',
  h1: 'Explore the city<br>like a game.',
  sub: 'ENYA matches quests to the way you travel. Discover hidden spots, earn points and claim rewards from local partners.',
  ctaWeb: 'Play in your browser',
  ctaApp: 'Get the app',
  storeIos: 'Get it on the App Store',
  storeAnd: 'Get it on Google Play',
  orWeb: 'or play in your browser',
  qr: 'On your phone? Scan the code and play in your phone browser.',
  partnerLink: 'Run a venue or an institution? See the partner offer',
  heroAlt: 'Warsaw Old Town Market Square with Christmas lights',
  p1t: 'A route that fits you',
  p1d: 'A short onboarding and quests matched to your style.',
  p2t: 'Sightseeing as a game',
  p2d: 'Quests, points and badges for the places you discover.',
  p3t: 'Real rewards',
  p3d: 'Swap your points at local partners.',
  howTitle: 'How it works',
  s1t: 'Create an account',
  s1d: 'Sign up with your email and answer a few quick questions.',
  s2t: 'Pick a quest',
  s2d: 'Pick a quest in your city or in the city you are heading to.',
  s3t: 'Tick off stops',
  s3d: 'Check in on the spot. In museums, snap your ticket.',
  s4t: 'Claim rewards',
  s4d: 'Collect points, claim rewards and see your trip summary (Wrapped).',
  featTitle: "What you'll find in ENYA",
  f1t: 'Themed quests',
  f1d: 'Each with an optional local food stop.',
  f2t: 'Hidden spots',
  f2d: 'Places and partners no guidebook shows.',
  f3t: 'Points and rewards',
  f3d: 'Ready to claim at partners in your city.',
  f4t: 'Your places and quests',
  f4d: 'Add your own place or quest and share it with others.',
  f5t: 'Badges and traveller profile',
  f5d: 'You uncover your profile as you play.',
  f6t: 'Wrapped',
  f6d: 'A trip summary you can share with a link, plus an idea for your next stop.',
  pilotLabel: 'Christmas pilot in 6 cities',
  pilotDates: 'From 1 December<br>to 31 January',
  pilotText:
    'Christmas markets, lights and places no guidebook shows. Finish a quest at home, then see what waits in another city.',
  pilotHook: 'Done the market at home? Try a quest in another city.',
  pilotCta: 'Play the pilot',
  pilotAlt: 'Christmas market in Poznań with a Ferris wheel',
  citiesTitle: 'Pilot cities',
  citiesSub: 'Pick a city and start with a quest on the spot.',
  citiesMore: 'More cities coming soon.',
  cWaw: 'Warsaw',
  cKrk: 'Krakow',
  cTri: 'Tricity',
  altWaw: 'The Mermaid statue on the Old Town Market Square in Warsaw',
  altKrk: "St Mary's Basilica on the Main Square in Krakow",
  altPoz: 'The Town Hall and colourful houses on the Old Market Square in Poznań',
  altWro: 'The Cathedral on Ostrów Tumski in Wrocław',
  altTri: 'Long Market and the Main Town Hall in Gdańsk',
  altRze: 'Lubomirski Castle in Rzeszów',
  ppTitle: 'Pilot partners',
  ppSub:
    'Rewards and stops at 8 partners in 6 cities. To claim a reward, scan the ENYA QR code at the counter and show the staff your confirmation screen. Checking in at a venue needs no purchase.',
  pr1: '15% off in-store purchases',
  pt1: 'Once per player, cannot be combined with other offers',
  pr2: 'A sweet surprise with your bill',
  pt2: 'Chosen on the spot, once per player',
  pr3: '10% off your order',
  pt3: 'Once per player, excludes alcohol',
  pr4: '15% off the whole menu',
  pt4: 'For players who finish the quest; once per player; excludes alcohol',
  pr5: 'Free takeaway coffee or winter tea',
  pt5: 'For players who finish the quest; one per player',
  pr6: '10% off your ticket',
  pt6: 'At the museum ticket desk when you show the app; not valid for online tickets',
  pa6: 'Rynek 6 (Golden Sun House)',
  pr7: 'Coffee or tea for 5 zł and 10% off proziaki (local flatbreads)',
  pt7: 'Classic coffee: black, cappuccino or latte; no seasonal drinks',
  pr8: 'A stop with a task: find the Market Square on the model of 18th-century Rzeszów',
  pt8: 'No reward; you tick off the stop by checking in in the app',
  pa8: 'Rynek 12, entrance from ul. Baldachówka',
  pcred: 'Photo: REK, Muzeum Okręgowe w Rzeszowie',
  palt2: 'Entrance to Pod Samsonem restaurant on Freta Street in Warsaw',
  palt3: 'Illuminated Horyzonty sign over the entrance in Krakow',
  palt4: 'The bar and neon sign at Pyra Bar in Poznań',
  palt5: 'Townhouses on the Motława river in Gdańsk, home to Goldwasser restaurant',
  palt6: 'Entrance to the Pan Tadeusz Museum on the Market Square in Wrocław',
  palt7: 'Proziaki flatbreads being made at Proza in Rzeszów',
  palt8: 'Exhibition at the Museum of the History of Rzeszów: armour and militaria in a display case',
  partKicker: 'For partners',
  partTitle: 'We bring new guests to your door.',
  partText:
    'ENYA players look for local places. Join our quests or create your own, and pay only for what they buy from you.',
  partModelHead: 'You pay for results.',
  partModel: 'We charge on purchases by customers ENYA brings in. Terms are agreed one to one.',
  whoHead: 'Who it is for',
  who1: 'Restaurants and cafés',
  who2: 'Cultural institutions',
  who3: 'Tour organisers',
  who4: 'Cities and tourism organisations',
  who5: 'Brands',
  gainHead: 'What you get',
  gain1: 'New guests brought in by a quest',
  gain2: 'A spot on the ENYA map',
  gain3: 'Your own quests',
  gain4: 'Promotion for your district or city',
  partSponsored: 'Sponsored quests for brands and chains?',
  partTalk: "Let's talk",
  partCta: 'Become a partner',
  formHead: 'Put your place on the map',
  fName: 'Name',
  fType: 'Partner type',
  fCity: 'City',
  fPhone: 'Phone (optional)',
  fMsg: 'Message',
  t1: 'Restaurant or café',
  t2: 'Cultural institution',
  t3: 'Tour organiser',
  t4: 'City or tourism organisation',
  t5: 'Brand',
  fRodo:
    'The button opens a ready e-mail in your mail app; we only get your data once you send it to kontakt@enya-app.com. The data controller is ENRIKA GAWLOWSKA (NIP 8133618217). We use it only to contact you about a partnership. Details:',
  fErr: 'Please add a name, partner type, city and a valid email.',
  okTitle: 'Your e-mail is ready in your mail app.',
  okText:
    'Send it and we will reply within 2 working days. Mail app did not open? Write to kontakt@enya-app.com.',
  okAgain: 'Back to the form',
  faqTitle: 'Questions',
  q1: 'Is ENYA free?',
  a1: 'Yes. Playing in the pilot is free and needs no account.',
  q2: 'Which cities does it work in?',
  a2: 'The pilot runs in 6 cities: Warsaw, Krakow, Poznań, Wrocław, Tricity and Rzeszów. More cities coming soon.',
  q6: 'What happens after the pilot ends?',
  a6: 'ENYA keeps running. Christmas quests end on 31 January 2027, and your points and badges stay in the app.',
  q7: 'How do I become a partner?',
  a7: 'Fill in the form in the For partners section. You pay for results, and we agree the details one to one.',
  polTitle: 'Privacy policy: versions 5 and 6',
  polText:
    'On 24 November 2026 we updated the privacy policy. Version 5 describes backups: we copy server data before database structure changes and place imports. The copy is kept at most 7 days and used only to repair data after an error. Version 6 describes trip plans saved only on your device, an optional email account and collecting a partner reward. We will roll these features out gradually. It also covers retention and the right to object, including to abuse detection. The measurement scope is unchanged, so we don’t ask for measurement consent again. Full text: <a href="https://enya-app.com/en/privacy.html">enya-app.com/en/privacy.html</a>. This notice: <a href="https://start.enya-app.com/">start.enya-app.com</a>.',
  cityChip: 'You start in:',
  endTitle: 'Your adventure starts around the corner. Play now.',
  jdg: 'Service provider: ENRIKA GAWLOWSKA · NIP 8133618217 · kontakt@enya-app.com',
  terms: 'Terms',
  privacy: 'Privacy policy',
  contact: 'Contact',
  investors: 'Investors and media',
};
const PL_EXTRA = {
  storeIos: 'Pobierz z App Store',
  storeAnd: 'Pobierz z Google Play',
  ctaApp: 'Pobierz aplikację',
  fErr: 'Uzupełnij nazwę, typ partnera, miasto i poprawny e-mail.',
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* storage blocked */
    }
  },
};

/* ---------- Language ---------- */
const PL = Object.assign({}, PL_EXTRA);
$$('[data-i18n]').forEach((el) => {
  PL[el.dataset.i18n] = el.textContent;
});
$$('[data-i18n-html]').forEach((el) => {
  PL[el.dataset.i18nHtml] = el.innerHTML;
});
$$('[data-i18n-alt]').forEach((el) => {
  PL[el.dataset.i18nAlt] = el.getAttribute('alt');
});
$$('[data-i18n-aria]').forEach((el) => {
  PL[el.dataset.i18nAria] = el.getAttribute('aria-label');
});
let lang = 'pl';
const t = (k) => (lang === 'en' ? EN : PL)[k] ?? PL[k] ?? k;

function setLang(next) {
  lang = next === 'en' ? 'en' : 'pl';
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $$('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  $$('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });
  $$('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  updateStoreButton();
  updateCityChip();
}
$$('[data-lang]').forEach((b) =>
  b.addEventListener('click', () => {
    setLang(b.dataset.lang);
    store.set('enya-lang', lang);
  }),
);

/* ---------- Links: web, stores, city and UTM parameters ---------- */
const params = new URLSearchParams(location.search);
let city = null;
function withParams(url) {
  if (!/^https?:/.test(url)) return url;
  const u = new URL(url);
  params.forEach((v, k) => {
    if (k.startsWith('utm_')) u.searchParams.set(k, v);
  });
  if (city) u.searchParams.set('miasto', city);
  return u.toString();
}
const os = /iPhone|iPad|iPod/.test(navigator.userAgent)
  ? 'ios'
  : /Android/.test(navigator.userAgent)
    ? 'android'
    : 'other';
function updateLinks() {
  $$('[data-web]').forEach((a) => {
    a.href = CONFIG.webUrl ? withParams(CONFIG.webUrl) : '#pobierz';
  });
  $$('[data-ios]').forEach((a) => {
    a.hidden = !CONFIG.appStoreUrl;
    if (CONFIG.appStoreUrl) a.href = withParams(CONFIG.appStoreUrl);
  });
  $$('[data-android]').forEach((a) => {
    a.hidden = !CONFIG.playUrl;
    if (CONFIG.playUrl) a.href = withParams(CONFIG.playUrl);
  });
  $$('[data-stores]').forEach((el) => {
    el.hidden = !CONFIG.appStoreUrl && !CONFIG.playUrl;
  });
  $$('.city').forEach((a) => {
    if (!CONFIG.webUrl) return;
    const u = new URL(withParams(CONFIG.webUrl));
    u.searchParams.set('miasto', a.dataset.city);
    a.href = u.toString();
  });
  updateStoreButton();
}
function updateStoreButton() {
  const b = $('[data-store]');
  if (!b) return;
  const url = os === 'android' ? CONFIG.playUrl : os === 'ios' ? CONFIG.appStoreUrl : '';
  const orWeb = $('[data-or-web]');
  if (url) {
    b.href = withParams(url);
    b.textContent = os === 'ios' ? t('storeIos') : t('storeAnd');
    b.removeAttribute('data-web');
    if (orWeb) orWeb.hidden = false;
  } else {
    // No store listing for this phone yet: the sticky button opens the web game (no dead link).
    b.href = CONFIG.webUrl ? withParams(CONFIG.webUrl) : '#pobierz';
    b.textContent = t('ctaWeb');
    b.setAttribute('data-web', '');
    if (orWeb) orWeb.hidden = true;
  }
}

/* ---------- Cities ---------- */
function updateCityChip() {
  const chip = $('.city-chip');
  const sel = $('.city.selected');
  chip.hidden = !sel;
  if (sel) $('.city-name', chip).textContent = $('.name', sel).textContent;
}
$$('.city').forEach((a) =>
  a.addEventListener('click', () => {
    $$('.city').forEach((c) => {
      c.classList.toggle('selected', c === a);
      c.removeAttribute('aria-current');
    });
    a.setAttribute('aria-current', 'true');
    city = a.dataset.city;
    updateLinks();
    updateCityChip();
  }),
);

/* ---------- Mobile menu ---------- */
const menuBtn = $('.menu-btn');
const mobileNav = $('#mobile-nav');
menuBtn.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('a', mobileNav).forEach((a) =>
  a.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }),
);

/* ---------- Partner form ---------- */
const form = $('#pform');
const formErr = $('.form-error');
const formOk = $('.form-ok');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const need = ['name', 'type', 'city'];
  let ok = true;
  need.forEach((k) => {
    const bad = !String(data.get(k) || '').trim();
    form.elements[k].setAttribute('aria-invalid', String(bad));
    if (bad) ok = false;
  });
  const emailBad = !/^\S+@\S+\.\S+$/.test(String(data.get('email') || '').trim());
  form.elements.email.setAttribute('aria-invalid', String(emailBad));
  if (!ok || emailBad) {
    formErr.textContent = t('fErr');
    formErr.hidden = false;
    return;
  }
  formErr.hidden = true;
  const typeLabel = form.elements.type.selectedOptions[0]
    ? form.elements.type.selectedOptions[0].textContent
    : data.get('type');
  const lines = [
    `${t('fName')}: ${data.get('name')}`,
    `${t('fType')}: ${typeLabel}`,
    `${t('fCity')}: ${data.get('city')}`,
    `${t('fPhone')}: ${data.get('phone') || '-'}`,
    `E-mail: ${data.get('email')}`,
    '',
    String(data.get('message') || ''),
  ];
  const subject = `ENYA - partner: ${data.get('name')} (${data.get('city')})`;
  location.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  track('partner_form_submit');
  form.hidden = true;
  formOk.hidden = false;
});
$('button', formOk).addEventListener('click', () => {
  form.reset();
  formOk.hidden = true;
  form.hidden = false;
});

/* ---------- Cookies ----------
   The page sets no cookies and loads no trackers, so there is no consent banner (decision 969, ePrivacy art. 5(3)).
   Language choice is kept in localStorage only after the visitor clicks PL/EN (strictly necessary for that request).
   Adding any tracker requires a separate decision and a consent banner first. */
window.enyaConsent = { analytics: false, marketing: false };

/* ---------- Analytics events (no-op until consent and a real tracker exist) ---------- */
function track(name, props) {
  if (window.enyaConsent && window.enyaConsent.analytics && typeof window.gtag === 'function')
    window.gtag('event', name, props || {});
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.matches('[data-web]')) track('cta_web', { city });
  else if (a.matches('[data-ios], [data-android], [data-store]')) track('store_click', { os, city });
});

/* ---------- Start ---------- */
if (!CONFIG.festive) {
  $$('[data-festive]').forEach((el) => {
    el.hidden = true;
  });
}
updateLinks();
setLang(params.get('lang') || store.get('enya-lang') || 'pl');
