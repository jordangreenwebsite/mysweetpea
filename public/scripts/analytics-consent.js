(() => {
  'use strict';
  if (!['mysweetpeaflowers.com','www.mysweetpeaflowers.com'].includes(location.hostname)) return;
  const id = 'G-RZYNZ42HRL';
  const key = 'sweetpea-analytics-choice-v1';
  const publicRoutes = new Set(['','about-us','bouquets','flower-buckets','pick-your-own','weddings-shops-florists','winter-wreaths','sweet-pea-flowers','british-grown-flowers','diy-wedding-flowers','wholesale-flowers','seasonal-flowers','gift-flowers','flowers-for-sale-newent','flowers-for-sale-gloucester','flowers-for-sale-forest-of-dean','flowers-for-sale-ross-on-wye','flowers-for-sale-ledbury','wedding-flowers','event-flowers','table-flowers','business-flowers','bespoke-flower-arrangements','flower-journal']);
  const path = location.pathname.replace(/^\/+|\/+$/g, '');
  const noindex = /noindex/i.test(document.querySelector('meta[name="robots"]')?.content || '');
  const canMeasure = !noindex && (publicRoutes.has(path) || /^flower-journal\/[a-z0-9-]+$/.test(path));
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  let loaded = false;
  let tag;
  const banner = document.getElementById('analytics-choice');
  const settings = document.querySelectorAll('[data-analytics-settings]');
  const setVisible = visible => { if (banner) banner.hidden = !visible; };
  const clearCookies = () => {
    for (const item of document.cookie.split(';')) {
      const name = item.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', location.hostname, '.mysweetpeaflowers.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '') + '; SameSite=Lax; Secure';
      }
    }
  };
  const save = next => {
    choice = next;
    try { localStorage.setItem(key, choice); } catch {}
    setVisible(false);
  };
  const start = () => {
    if (!canMeasure || loaded || choice !== 'accepted') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    const url = location.origin + location.pathname;
    window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:url,page_referrer:'',page_title:document.title});
    window.gtag('event','page_view',{send_to:id,page_location:url,page_referrer:'',page_title:document.title});
    tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  };
  const accept = () => { save('accepted'); start(); };
  const reject = () => {
    save('rejected');
    window['ga-disable-' + id] = true;
    if (typeof window.gtag === 'function') window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    if (tag) tag.remove();
    clearCookies();
    // Reload after withdrawing consent so the already loaded library cannot run again.
    if (loaded) location.reload();
  };
  document.getElementById('analytics-accept')?.addEventListener('click',accept);
  document.getElementById('analytics-reject')?.addEventListener('click',reject);
  settings.forEach(button => button.addEventListener('click',() => { setVisible(true); document.getElementById('analytics-accept')?.focus(); }));
  if (choice !== 'accepted') {
    window['ga-disable-' + id] = true;
    clearCookies();
  }
  if (canMeasure && choice !== 'accepted' && choice !== 'rejected') setVisible(true);
  if (choice === 'accepted') start();
  window.addEventListener('storage', event => {
    if (event.key === key && event.newValue !== 'accepted') {
      window['ga-disable-' + id] = true;
      clearCookies();
      if (loaded) location.reload();
      else { choice = event.newValue; setVisible(canMeasure && choice !== 'rejected'); }
    }
  });
})();