/* TikTok Pixel with consent for European visitors.
   Everyone else: loads right away.
   Visitors whose browser time zone is in the EU, EEA, UK or Switzerland: the pixel loads only after they press Accept.
   Key events that the page already sends to Google Analytics (gtag) are also sent to TikTok,
   so no page needs its own TikTok calls. Include this file right after the GA4 snippet. */
(function () {
  var PIXEL_ID = 'DC4N75BC77UCAR1O3R60';
  var KEY = 'ss_cookie_consent_tt';

  // Standard TikTok stub: queues ttq calls until events.js arrives
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e };
    ttq.load = function (e, n) {
      var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner;
      ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {};
      n = document.createElement("script"); n.type = "text/javascript", n.async = !0, n.src = r + "?sdkid=" + e + "&lib=" + t;
      e = document.getElementsByTagName("script")[0]; e.parentNode.insertBefore(n, e)
    };
  }(window, document, 'ttq');

  var ttq = window.ttq;
  ttq.page();

  // GA4 event name -> TikTok standard event
  var MAP = {
    ss_visited_result: 'ViewContent',
    tf_app_result_viewed: 'ViewContent',
    ss_origin_result_viewed: 'ViewContent',
    generate_lead: 'SubmitForm',
    ss_clicked_buy: 'InitiateCheckout',
    tf_app_clicked_buy: 'InitiateCheckout',
    book_click: 'Contact',
    calendly_scheduled: 'PlaceAnOrder',
    workshop_preregister: 'CompleteRegistration',
    book_download: 'Download',
    ss_clicked_telegram: 'ClickButton',
    tf_app_clicked_telegram: 'ClickButton',
    open_bot_ru: 'ClickButton',
    tf_app_signup_clicked: 'ClickButton'
  };

  var ga = window.gtag;
  if (typeof ga === 'function') {
    window.gtag = function (cmd, name, params) {
      try {
        if (cmd === 'event' && MAP[name]) {
          var data = {
            contents: [{
              content_id: name,
              content_type: 'product',
              content_name: (params && (params.content_name || params.session || params.page)) || location.pathname
            }],
            currency: 'USD',
            description: name
          };
          // A completed session booking is worth $111
          if (name === 'calendly_scheduled') data.value = 111;
          ttq.track(MAP[name], data);
        }
      } catch (e) {}
      return ga.apply(this, arguments);
    };
  }

  function loadPixel() {
    if (window.__ssTikTokLoaded) return;
    window.__ssTikTokLoaded = true;
    ttq.load(PIXEL_ID);
  }

  function isEurope() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      // EU, EEA, UK and Switzerland only (GDPR). Russia, Belarus, Turkey and others load as usual.
      return /^Europe\/(Amsterdam|Athens|Belfast|Berlin|Bratislava|Brussels|Bucharest|Budapest|Busingen|Copenhagen|Dublin|Gibraltar|Guernsey|Helsinki|Isle_of_Man|Jersey|Lisbon|Ljubljana|London|Luxembourg|Madrid|Malta|Mariehamn|Nicosia|Oslo|Paris|Prague|Riga|Rome|Sofia|Stockholm|Tallinn|Vaduz|Vienna|Vilnius|Warsaw|Zagreb|Zurich)$/.test(tz) ||
        /^(Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Asia\/(Nicosia|Famagusta)|Arctic\/Longyearbyen)$/.test(tz);
    } catch (e) { return false; }
  }

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  if (!isEurope()) { loadPixel(); return; }

  var choice = getChoice();
  if (choice === 'accept') { loadPixel(); return; }
  if (choice === 'decline') return;

  function showBanner() {
    var css = document.createElement('style');
    css.textContent =
      '#ss-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;box-sizing:border-box;max-width:560px;margin:0 auto;' +
      'background:#fff;border-top:6px solid #AFFC41;border-radius:14px;color:#1B2B40;padding:16px 22px 20px;text-align:left;' +
      'font:400 16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-shadow:0 12px 40px rgba(14,42,77,0.35)}' +
      'body:has(.bottom-nav) #ss-consent{bottom:76px}' +
      '#ss-consent a{color:#1F5FAE;text-decoration:underline}' +
      '#ss-consent .ss-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}' +
      '#ss-consent button{flex:1;min-width:120px;min-height:46px;padding:10px 16px;cursor:pointer;border-radius:8px;' +
      'font:600 14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;' +
      'border:2px solid #AFFC41;background:#AFFC41;color:#24400A}' +
      '#ss-consent button.ss-no{border-color:#1F5FAE;background:#fff;color:#1F5FAE}' +
      '#ss-consent button:focus-visible{outline:3px solid #5DB4E8;outline-offset:2px}';
    document.head.appendChild(css);

    var b = document.createElement('div');
    b.id = 'ss-consent';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML =
      'We use a TikTok cookie to measure our ads and show our content to people who may enjoy it. ' +
      'You choose. <a href="https://www.starseedsoultype.com/privacy.html">Privacy Policy</a>' +
      '<div class="ss-row"><button type="button" class="ss-yes">Accept</button>' +
      '<button type="button" class="ss-no">Decline</button></div>';
    document.body.appendChild(b);

    b.querySelector('.ss-yes').onclick = function () { setChoice('accept'); b.remove(); loadPixel(); };
    b.querySelector('.ss-no').onclick = function () { setChoice('decline'); b.remove(); };
  }

  if (document.body) showBanner();
  else document.addEventListener('DOMContentLoaded', showBanner);
})();
