(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var b = data.business || {};
  var l = data.labels || {};
  var d = data.developer || {};
  var m = data.meta || {};
  var app = document.getElementById("app");
  var bar = document.getElementById("action-bar");
  if (!app || !bar) return;

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var tz = b.timezone || "Asia/Kolkata";

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function httpUrl(value) {
    try {
      var u = new URL(String(value || ""), window.location.href);
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : "";
    } catch (e) { return ""; }
  }
  function telUrl(phone) {
    var clean = String(phone || "").replace(/[^\d+]/g, "");
    return clean ? "tel:" + clean : "";
  }
  function waUrl(message) {
    var num = String(b.whatsapp || "").replace(/\D/g, "");
    if (!num) return "";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message || b.whatsappMessage || "");
  }
  function linkOrInert(href, className, inner, inertTitle) {
    if (href) {
      var external = href.indexOf("http") === 0;
      return '<a class="' + className + '" href="' + esc(href) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + inner + "</a>";
    }
    return '<a class="' + className + '" href="#" data-inert="true" aria-disabled="true" title="' +
      esc(inertTitle || m.sampleNote || "") + '">' + inner + "</a>";
  }
  function tone(value) {
    var allowed = ["a", "b", "c", "d", "e", "f"];
    return allowed.indexOf(String(value || "")) > -1 ? value : "a";
  }

  function imageSrc(value) {
    var src = String(value || "").trim();
    return /^images\/[\w.-]+\.(webp|jpe?g|png|svg)$/.test(src) ? src : "";
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function icon(name) {
    var body = {
      phone: '<path d="M6.6 3h3l1.2 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/>',
      whatsapp: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/><path d="M9.4 9.2c.3 3 2.6 5.3 5.6 5.6l1-1.6-2.1-1-1 1c-1.2-.5-2.1-1.4-2.6-2.6l1-1-1-2.1-1.9.7Z"/>',
      pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
      check: '<path d="m5 12 4 4 10-10"/>',
      star: '<path d="M12 17.27 18.18 21l1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21Z"/>',
      person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
      left: '<path d="M19 12H5m6-6-6 6 6 6"/>',
      right: '<path d="M5 12h14m-6-6 6 6-6 6"/>'
    }[name] || '<circle cx="12" cy="12" r="8"/>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* words wrapped for the rise-in animation */
  function splitHtml(text, startIndex, tag) {
    var words = String(text || "").split(/\s+/).filter(Boolean);
    return words.map(function (w, i) {
      return '<span class="w"><span class="wi" style="--i:' + (i + (startIndex || 0)) + '">' + esc(w) + "</span></span>";
    }).join(" ");
  }
  function charSplitHtml(text) {
    var out = "";
    var words = String(text || "").split(" ");
    var n = 0;
    words.forEach(function (word, wi) {
      out += '<span style="display:inline-block;white-space:nowrap">';
      word.split("").forEach(function (ch) {
        out += '<span class="w"><span class="wi" style="--i:' + (n++) + '">' + esc(ch) + "</span></span>";
      });
      out += "</span>";
      if (wi < words.length - 1) out += " ";
    });
    return out;
  }

  /* ---------- opening hours (in the gym's own timezone) ---------- */
  var DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  function zoneNow() {
    var date = new Date();
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(date);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var idx = DAYS.indexOf(String(map.weekday).toLowerCase());
      if (idx > -1) return { day: idx, mins: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10), h: pad(parseInt(map.hour, 10) % 24), m: map.minute };
    } catch (e) { /* use device time */ }
    return { day: (date.getDay() + 6) % 7, mins: date.getHours() * 60 + date.getMinutes(), h: pad(date.getHours()), m: pad(date.getMinutes()) };
  }
  function to24(h, min, ap) {
    h = parseInt(h, 10); min = parseInt(min || "0", 10);
    if (ap) { ap = ap.toLowerCase(); h = (h % 12) + (ap === "pm" ? 12 : 0); }
    return h * 60 + min;
  }
  function parseSlot(text) {
    var r = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*[–—-]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(String(text || ""));
    if (!r) return null;
    var endAp = r[6] || null;
    var startAp = r[3] || endAp;
    return { start: to24(r[1], r[2], startAp), end: to24(r[4], r[5], endAp) };
  }
  var timings = Array.isArray(data.timings) ? data.timings : [];
  function dayIndexFor(i) {
    var name = timings[i] && String(timings[i].day || "").toLowerCase();
    var k = DAYS.indexOf(name);
    return k > -1 ? k : i;
  }
  function openState() {
    var now = zoneNow();
    for (var i = 0; i < timings.length; i++) {
      if (dayIndexFor(i) !== now.day) continue;
      var slots = timings[i].slots || [];
      if (!slots.length) return { known: true, open: false, today: i };
      var ok = false, parsed = false;
      slots.forEach(function (s) {
        var p = parseSlot(s);
        if (p) { parsed = true; if (now.mins >= p.start && now.mins < p.end) ok = true; }
      });
      return { known: parsed, open: ok, today: i };
    }
    return { known: false, open: false, today: -1 };
  }
  function offsetLabel() {
    try {
      var p = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(new Date());
      for (var i = 0; i < p.length; i++) if (p[i].type === "timeZoneName") return p[i].value.replace("GMT", "UTC");
    } catch (e) { /* ignore */ }
    return "";
  }

  var T = {
    open: l.openNow || "Open now",
    closed: l.closedNow || "Closed now",
    today: l.todayLabel || "Today",
    menu: l.menuOpen || "Menu",
    close: l.menuClose || "Close",
    loading: l.loading || "Loading"
  };

  /* ---------- build page ---------- */
  var tabs = data.serviceTabs || [];
  var trainers = data.trainers || [];
  var packages = data.packages || [];
  var gallery = data.gallery || [];
  var reviews = data.reviews || [];
  var highlights = (data.hero && data.hero.highlights) || [];

  var nav = [
    { id: "services", label: l.navServices || "Services", n: tabs.length },
    { id: "trainers", label: l.navCoaches || "Coaches", n: trainers.length },
    { id: "packages", label: l.navPlans || "Plans", n: packages.length },
    { id: "timings", label: l.navHours || "Hours", n: 0 },
    { id: "reviews", label: l.navReviews || "Reviews", n: reviews.length },
    { id: "contact", label: l.navContact || "Contact", n: 0 }
  ];

  var initials = String(b.name || "").split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join("").toUpperCase();
  var nameWords = String(b.name || "").split(/\s+/).filter(Boolean);

  var html = "";
  html += '<a class="skip-link" href="#main">' + esc(l.skipToContent) + "</a>";

  /* header */
  html += '<header class="topbar" id="topbar"><div class="wrap topbar__inner">' +
    '<a class="brand" href="#top" aria-label="' + esc(b.name) + '"><span class="brand__mark">' + esc(initials) + '</span><span class="brand__name">' + esc(b.name) + "</span></a>" +
    '<nav class="nav" aria-label="Main">' + nav.map(function (n) {
      return '<a href="#' + n.id + '">' + esc(n.label) + (n.n ? "<sup>" + n.n + "</sup>" : "") + "</a>";
    }).join("") + "</nav>" +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span>' + esc(T.menu) + "</span><i></i></button>" +
    "</div></header>";

  html += '<button class="menu-close" type="button" id="menu-close">' + esc(T.close) + "</button>";
  html += '<div class="menu" id="menu" aria-label="Menu">' +
    '<div class="menu__links">' + nav.map(function (n) {
      return '<a href="#' + n.id + '"><span>' + esc(n.label) + "</span>" + (n.n ? "<sup>" + n.n + "</sup>" : "") + "</a>";
    }).join("") + "</div>" +
    '<div class="menu__foot">' +
    linkOrInert(waUrl(b.whatsappMessage), "btn btn--primary btn--block", icon("whatsapp") + "<span>" + esc(l.heroCta) + "</span>", m.sampleNote) +
    linkOrInert(telUrl(b.phone), "btn btn--ghost btn--block", icon("phone") + "<span>" + esc(l.heroSecondary) + "</span>", m.sampleNote) +
    "</div></div>";

  html += "<main id=\"main\">";

  /* hero */
  html += '<section class="hero" id="top" data-theme="lime"><div class="hero__blob" aria-hidden="true"></div>' +
    '<div class="wrap hero__top">' +
    '<div class="hero__eyebrow mono"><span>' + esc(l.heroEyebrow) + '</span><span class="js-status"><span class="pulse-dot"></span><span class="js-status-text"></span> · <span class="js-clock"></span></span></div>' +
    '<div class="wordmark" id="wordmark" aria-hidden="true">' +
    nameWords.map(function (w, i) { return '<span class="wm-line"><span style="--i:' + i + '">' + esc(w) + "</span></span>"; }).join("") +
    "</div></div>" +
    '<div class="wrap hero__bottom">' +
    '<h1 class="hero__headline">' + esc(l.heroHeadline) + "</h1>" +
    '<div class="hero__side">' +
    '<p class="hero__tagline">' + esc(b.tagline) + "</p>" +
    '<div class="hero__actions">' +
    linkOrInert(waUrl(b.whatsappMessage), "btn btn--primary", icon("whatsapp") + "<span>" + esc(l.heroCta) + "</span>", m.sampleNote) +
    linkOrInert(telUrl(b.phone), "btn btn--ghost", icon("phone") + "<span>" + esc(l.heroSecondary) + "</span>", m.sampleNote) +
    "</div>" +
    '<ul class="hero__chips mono">' + highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
    '<div class="hero__meta mono">' + '<span>' + icon("star") + "<strong>" + esc(l.ratingLabel) + ": " + esc(b.rating) + "</strong> · " + esc(b.reviewCount) + "</span></div>" +
    "</div></div></section>";

  /* about (light) */
  var introSentences = String(b.intro || "").match(/[^.!?]+[.!?]*/g) || [];
  var aboutLead = String(b.name || "") + " —";
  var aboutPlain = introSentences.length > 1 ? introSentences[0].trim() : "";
  var aboutHl = introSentences.length > 1 ? introSentences.slice(1).join(" ").trim() : String(b.intro || "").trim();
  var aw = [];
  aboutLead.split(/\s+/).filter(Boolean).forEach(function (w) { aw.push('<span class="aw">' + esc(w) + "</span>"); });
  aw.push('<span class="avatar-inline" aria-hidden="true">' + icon("person") + "</span>");
  aboutPlain.split(/\s+/).filter(Boolean).forEach(function (w) { aw.push('<span class="aw">' + esc(w) + "</span>"); });
  aboutHl.split(/\s+/).filter(Boolean).forEach(function (w) { aw.push('<span class="aw is-hl">' + esc(w) + "</span>"); });

  html += '<section class="section theme-light" id="about" data-theme="light"><div class="wrap">' +
    '<span class="mono eyebrow-s reveal">' + esc(l.aboutEyebrow || "About") + "</span>" +
    '<p class="about__statement" id="about-text">' + aw.join(" ") + "</p>" +
    '<div class="about__cols">' +
    '<p class="reveal">' + esc(b.tagline) + "</p>" +
    '<p class="reveal" style="--d:100ms">' + esc(highlights.join(" · ")) + "</p>" +
    '<a class="link-arrow reveal" href="#packages">' + esc(l.aboutCta || "See plans") + " <span>→</span></a>" +
    "</div></div></section>";

  /* gallery (dark, warping cards) */
  html += '<section class="section theme-dark" id="gallery" data-theme="dark"><div class="wrap">' +
    '<div class="sec-head"><h2 class="title split" data-split>' + splitHtml(l.galleryTitle) + "</h2>" +
    '<p class="sec-sub reveal">' + esc(l.gallerySubtitle) + "</p></div>" +
    '<div class="gallery">';
  gallery.forEach(function (g, i) {
    var src = imageSrc(g.image);
    html += '<figure class="warp reveal"><div class="warp__inner tone-' + tone(g.tone) +
      (src ? " has-photo" : "") + '" data-warp>' +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(g.label) + '" loading="lazy" decoding="async">' : "") +
      '<span class="warp__big" aria-hidden="true">' + esc(g.tag) + "</span></div>" +
      '<figcaption class="warp__cap mono"><strong>' + esc(g.label) + "</strong><span>" + pad(i + 1) + "</span></figcaption></figure>";
  });
  html += "</div></div></section>";

  /* services (light) */
  html += '<section class="section theme-light" id="services" data-theme="light"><div class="wrap">' +
    '<div class="sec-head"><h2 class="title split" data-split>' + splitHtml(l.servicesTitle) + "</h2>" +
    '<p class="sec-sub reveal">' + esc(l.servicesSubtitle) + "</p></div>" +
    '<div data-tabs>' +
    '<div class="tablist reveal" role="tablist" aria-label="' + esc(l.servicesTabsLabel) + '">';
  tabs.forEach(function (tab, i) {
    html += '<button class="tab" type="button" role="tab" id="tab-' + esc(tab.id) + '" aria-controls="panel-' + esc(tab.id) +
      '" aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '">' + esc(tab.label) + "</button>";
  });
  html += "</div>";
  tabs.forEach(function (tab, i) {
    html += '<div class="tabpanel" role="tabpanel" id="panel-' + esc(tab.id) + '" aria-labelledby="tab-' + esc(tab.id) + '" tabindex="0"' + (i === 0 ? "" : " hidden") + '><ul>';
    (tab.items || []).forEach(function (item, k) {
      html += '<li class="svc-row"><span class="svc-row__idx mono">' + pad(k + 1) + "</span>" +
        '<div class="svc-row__name">' + esc(item.name) + "</div>" +
        '<div class="svc-row__detail">' + esc(item.detail) + "</div>" +
        '<div class="svc-row__price">' + esc(item.price) + "</div></li>";
    });
    html += "</ul>" +
      '<p class="note">' + esc(l.priceNote) + "</p>" +
      '<div class="svc-cta">' + linkOrInert(waUrl((b.whatsappMessage || "") + " — I would like to know more about " + tab.label),
        "btn btn--ghost btn--small", icon("whatsapp") + "<span>" + esc(l.enquireLabel) + "</span>", m.sampleNote) + "</div></div>";
  });
  html += "</div></div></section>";

  /* coaches (dark) */
  html += '<section class="section theme-dark" id="trainers" data-theme="dark"><div class="wrap coaches">' +
    '<div class="sec-head"><h2 class="title split" data-split>' + splitHtml(l.trainersTitle) + "</h2>" +
    '<p class="sec-sub reveal">' + esc(l.trainersSubtitle) + "</p></div><div>";
  trainers.forEach(function (t, i) {
    var src = imageSrc(t.image);
    html += '<article class="coach reveal"><div class="coach__avatar tone-' + tone(t.tone) + '">' +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(t.name) + '" loading="lazy" decoding="async">' : icon("person")) +
      "</div>" +
      "<h3>" + esc(t.name) + "</h3>" +
      '<div class="coach__role mono">' + esc(t.role) + "</div>" +
      '<p class="coach__focus">' + esc(t.focus) + "</p></article>";
  });
  html += '</div><p class="note">' + esc(l.trainersNote || "") + "</p></div></section>";

  /* plans (light) */
  html += '<section class="section theme-light" id="packages" data-theme="light"><div class="wrap">' +
    '<div class="sec-head"><h2 class="title split" data-split>' + splitHtml(l.packagesTitle) + "</h2>" +
    '<p class="sec-sub reveal">' + esc(l.packagesSubtitle) + "</p></div>" +
    '<div class="plans reveal">';
  packages.forEach(function (p) {
    var featured = p.featured === true;
    html += '<article class="plan' + (featured ? " plan--featured" : "") + '">' +
      (featured ? '<span class="plan__tag mono">' + esc(l.featuredTag) + "</span>" : '<span class="plan__spacer"></span>') +
      '<h3 class="plan__name">' + esc(p.name) + "</h3>" +
      '<div class="plan__price">' + esc(p.price) + "</div>" +
      '<div class="plan__per">' + esc(p.per) + "</div>" +
      '<p class="plan__blurb">' + esc(p.blurb) + "</p><ul class=\"plan__features\">";
    (p.features || []).forEach(function (f) { html += "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>"; });
    html += "</ul>" +
      linkOrInert(waUrl((b.whatsappMessage || "") + " — I am interested in the " + p.name + " plan"),
        "btn " + (featured ? "btn--primary" : "btn--ghost"), icon("whatsapp") + "<span>" + esc(l.packageCta) + "</span>", m.sampleNote) +
      "</article>";
  });
  html += '</div><p class="note">' + esc(l.packageNote) + "</p></div></section>";

  /* hours (dark) */
  html += '<section class="section theme-dark" id="timings" data-theme="dark"><div class="wrap">' +
    '<div class="sec-head"><h2 class="title split" data-split>' + splitHtml(l.timingsTitle) + "</h2>" +
    '<p class="sec-sub reveal">' + esc(l.timingsSubtitle) + "</p></div>" +
    '<div class="hours"><div class="reveal" id="hour-list">';
  timings.forEach(function (t, i) {
    var closed = !t.slots || !t.slots.length;
    html += '<div class="hour-row" data-day="' + dayIndexFor(i) + '">' +
      '<div class="hour-row__day">' + esc(t.day) + "</div>" +
      '<div class="hour-row__slots">' + (closed ? esc(l.closedLabel) : esc(t.slots.join(" · "))) + "</div>" +
      '<div class="hour-row__state mono"></div></div>';
  });
  html += "</div>" +
    '<aside class="hours__aside reveal"><span class="mono eyebrow-s">' + esc(b.name) + "</span>" +
    "<p>" + esc(b.intro) + "</p><p class=\"note\">" + esc(l.timingsNote) + "</p></aside></div></div></section>";

  /* reviews (lime) */
  html += '<section class="reviews theme-lime" id="reviews" data-theme="lime"><div class="wrap">' +
    '<h2 class="title split" data-split>' + splitHtml(l.reviewsTitle) + "</h2>" +
    '<div class="quotes" aria-live="polite">';
  reviews.forEach(function (r, i) {
    html += '<figure class="quote' + (i === 0 ? " is-active" : "") + '" style="margin:0"><p>' + esc(r.text) + '</p><figcaption class="quote__author mono">' + esc(r.author) + "</figcaption></figure>";
  });
  html += "</div>" +
    '<div class="pager"><button class="pager__btn" type="button" data-dir="-1" aria-label="' + esc(l.reviewsPrev || "Previous review") + '">' + icon("left") + "</button>" +
    '<span class="pager__count mono" id="pager-count">01 / ' + pad(reviews.length) + "</span>" +
    '<button class="pager__btn" type="button" data-dir="1" aria-label="' + esc(l.reviewsNext || "Next review") + '">' + icon("right") + "</button></div>" +
    '<p class="reviews__note">' + esc(l.reviewsSubtitle) + "</p></div></section>";

  /* contact (dark) */
  html += '<section class="section contact theme-dark" id="contact" data-theme="dark"><div class="wrap">' +
    '<span class="mono eyebrow-s" style="color:var(--muted);opacity:1">' + esc(l.contactEyebrow || "Say hello") + "</span>" +
    linkOrInert(telUrl(b.phone), "contact__big", charSplitHtml(b.phone), m.sampleNote) +
    linkOrInert(waUrl(b.whatsappMessage), "link-arrow", esc(l.heroCta) + " <span>→</span>", m.sampleNote) +
    '<div class="contact__cols">' +
    '<div><span class="contact__label mono">' + esc(l.contactTitle || "Contact") + '</span><div class="contact__status js-status"><span class="pulse-dot"></span><span class="js-status-text"></span></div>' +
    '<span class="contact__label mono" style="margin-top:32px">' + esc(l.servicesLinkLabel || "Services") + '</span><ul class="contact__list">' +
    tabs.map(function (t) { return "<li>" + esc(t.label) + "</li>"; }).join("") + "</ul></div>" +
    '<div><span class="contact__label mono">' + esc(l.addressTitle) + '</span><div class="visit__value">' + esc(b.address) + "</div>" +
    '<p class="visit__sub">' + esc(l.mapSubtitle) + "</p>" +
    '<div class="visit__link">' + linkOrInert(httpUrl(b.mapLink), "link-arrow", esc(l.directions) + " <span>↗</span>", m.sampleNote) + "</div></div>" +
    '<div class="map-card" aria-hidden="true"><div class="map-card__pin">' + icon("pin") + '</div><div class="map-card__hint mono">' + esc(b.locality) + "</div></div>" +
    "</div></div></section>";

  html += "</main>";

  /* footer */
  html += '<footer class="footer theme-dark" data-theme="dark"><div class="wrap">' +
    '<span class="footer__word" id="footer-word" aria-hidden="true"><span>' + esc(b.name) + "</span></span>" +
    '<div class="footer__row mono"><span class="js-clock-full"></span>' +
    "<span>" + esc(l.footerNotePrefix) + esc(d.name) + " | " + esc(d.number) + "</span>" +
    '<span class="footer__sample">' + esc(m.sampleNote || l.sampleNote) + "</span></div></div></footer>";

  app.innerHTML = html;

  /* sticky mobile action bar */
  bar.innerHTML = '<div class="action-bar__inner">' +
    linkOrInert(telUrl(b.phone), "btn btn--primary btn--block", icon("phone") + "<span>" + esc(l.call) + "</span>", m.sampleNote) +
    linkOrInert(waUrl(b.whatsappMessage), "btn btn--ghost btn--block", icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>", m.sampleNote) +
    "</div>";

  document.title = l.pageTitle || b.name || "";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", b.tagline || "");

  /* ---------- loader ---------- */
  var loader = document.createElement("div");
  loader.className = "loader";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = '<div class="loader__brand">' + esc(b.name) + '</div><div class="loader__label mono">' + esc(T.loading) +
    '</div><div class="loader__count"><span id="loader-n">000</span><sup>%</sup></div><div class="loader__bar"><i id="loader-bar"></i></div>';

  function ready() {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    fitAll();
    onScroll();
  }

  if (reduce) {
    document.body.classList.add("is-ready");
  } else {
    document.body.classList.add("is-loading");
    document.body.appendChild(loader);
    var ln = document.getElementById("loader-n");
    var lb = document.getElementById("loader-bar");
    var t0 = null, dur = 1700, finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      ln.textContent = "100"; lb.style.transform = "scaleX(1)";
      window.setTimeout(function () {
        loader.classList.add("is-done");
        ready();
        window.setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 1100);
      }, 280);
    }
    var step = function (ts) {
      if (finished) return;
      if (t0 === null) t0 = ts;
      var p = clamp((ts - t0) / dur, 0, 1);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var n = Math.round(e * 100);
      ln.textContent = (n < 100 ? "0" : "") + (n < 10 ? "0" : "") + n;
      lb.style.transform = "scaleX(" + e + ")";
      if (p < 1) window.requestAnimationFrame(step); else finish();
    };
    window.requestAnimationFrame(step);
    window.setTimeout(finish, 4500); /* never leave visitors stuck */
  }

  /* ---------- fit giant type to the screen ---------- */
  var wm = document.getElementById("wordmark");
  var fw = document.getElementById("footer-word");

  function textWidth(el, size) {
    el.style.fontSize = size + "px";
    return el.getBoundingClientRect().width;
  }
  function fitAll() {
    var heroWrap = document.querySelector(".hero__top");
    if (wm && heroWrap) {
      var cs = window.getComputedStyle(heroWrap);
      var avail = heroWrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var row = window.matchMedia("(min-width: 900px)").matches;
      var spans = Array.prototype.slice.call(wm.querySelectorAll(".wm-line > span"));
      var lines = Array.prototype.slice.call(wm.querySelectorAll(".wm-line"));
      var probe = 100;
      var maxH = Math.max(window.innerHeight * 0.3, 120);
      var size;
      wm.style.fontSize = probe + "px";
      if (row) {
        var gap = probe * 0.2 * Math.max(0, spans.length - 1);
        var total = gap;
        spans.forEach(function (s) { total += s.getBoundingClientRect().width; });
        size = probe * avail / Math.max(total, 1);
      } else {
        var widest = 1;
        spans.forEach(function (s) { widest = Math.max(widest, s.getBoundingClientRect().width); });
        size = probe * avail / widest;
      }
      size = Math.min(size, row ? 400 : maxH);
      wm.style.fontSize = (size * 0.985) + "px";
    }
    if (fw) {
      var wrapW = fw.parentNode.clientWidth;
      var inner = fw.firstChild;
      fw.style.fontSize = "100px";
      var w100 = inner.getBoundingClientRect().width;
      fw.style.fontSize = (100 * wrapW / Math.max(w100, 1) * 0.985) + "px";
    }
    var big = document.querySelector(".contact__big");
    if (big) { /* keep long numbers inside the screen */
      var host = big.parentNode.clientWidth;
      big.style.fontSize = "";
      if (big.scrollWidth > host) {
        var cur = parseFloat(window.getComputedStyle(big).fontSize);
        big.style.fontSize = (cur * host / big.scrollWidth * 0.97) + "px";
      }
    }
  }
  var rzT;
  window.addEventListener("resize", function () { window.clearTimeout(rzT); rzT = window.setTimeout(fitAll, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  window.addEventListener("load", fitAll);
  fitAll();

  /* ---------- live status + clock ---------- */
  function updateStatus() {
    var st = openState();
    var text = st.known ? (st.open ? T.open : T.closed) : "";
    Array.prototype.forEach.call(document.querySelectorAll(".js-status"), function (el) {
      el.classList.toggle("is-open", st.known && st.open);
      var t = el.querySelector(".js-status-text");
      if (t) t.textContent = text;
      if (!st.known) el.style.visibility = "hidden"; else el.style.visibility = "";
    });
    var now = zoneNow();
    var time = now.h + ":" + now.m;
    Array.prototype.forEach.call(document.querySelectorAll(".js-clock"), function (el) { el.textContent = time; });
    Array.prototype.forEach.call(document.querySelectorAll(".js-clock-full"), function (el) {
      el.textContent = time + " " + offsetLabel() + " " + String(b.locality || "");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".hour-row"), function (row) {
      var isToday = parseInt(row.getAttribute("data-day"), 10) === now.day;
      row.classList.toggle("is-today", isToday);
      var s = row.querySelector(".hour-row__state");
      if (s) s.textContent = isToday ? T.today : "";
    });
  }
  updateStatus();
  window.setInterval(updateStatus, 30000);

  /* ---------- behaviour: click guards, tabs, menu, reviews ---------- */
  document.addEventListener("click", function (event) {
    var inert = event.target.closest && event.target.closest('[data-inert="true"]');
    if (inert) event.preventDefault();
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-tabs]"), function (group) {
    var tablist = group.querySelector('[role="tablist"]');
    var list = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    if (!tablist || !list.length) return;
    function activate(tab) {
      list.forEach(function (item) {
        var sel = item === tab;
        item.setAttribute("aria-selected", sel ? "true" : "false");
        item.tabIndex = sel ? 0 : -1;
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !sel;
      });
    }
    tablist.addEventListener("click", function (e) {
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && group.contains(tab)) activate(tab);
    });
    tablist.addEventListener("keydown", function (e) {
      var cur = list.indexOf(document.activeElement);
      if (cur < 0) return;
      var next = null;
      if (e.key === "ArrowRight") next = (cur + 1) % list.length;
      if (e.key === "ArrowLeft") next = (cur - 1 + list.length) % list.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = list.length - 1;
      if (next === null) return;
      e.preventDefault();
      list[next].focus();
      activate(list[next]);
    });
  });

  /* menu overlay */
  var menu = document.getElementById("menu");
  var menuBtn = document.querySelector(".menu-btn");
  var menuClose = document.getElementById("menu-close");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && menuClose) menuClose.focus(); else if (menuBtn && menuBtn.offsetParent) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(true); });
  if (menuClose) menuClose.addEventListener("click", function () { setMenu(false); });
  if (menu) menu.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 980 && document.body.classList.contains("menu-open")) setMenu(false); });

  /* review slider */
  var quotes = Array.prototype.slice.call(document.querySelectorAll(".quote"));
  var counter = document.getElementById("pager-count");
  var qi = 0;
  function showQuote(i) {
    if (!quotes.length) return;
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach(function (q, k) { q.classList.toggle("is-active", k === qi); });
    if (counter) counter.textContent = pad(qi + 1) + " / " + pad(quotes.length);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".pager__btn"), function (btn) {
    btn.addEventListener("click", function () { showQuote(qi + parseInt(btn.getAttribute("data-dir"), 10)); });
  });
  if (quotes.length < 2) { var pg = document.querySelector(".pager"); if (pg) pg.style.display = "none"; }

  /* ---------- scroll reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal, [data-split], .contact__big"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- scroll-linked motion ---------- */
  var topbar = document.getElementById("topbar");
  var themed = Array.prototype.slice.call(document.querySelectorAll("[data-theme]"));
  var warps = Array.prototype.slice.call(document.querySelectorAll("[data-warp]"));
  var aboutText = document.getElementById("about-text");
  var aboutWords = aboutText ? Array.prototype.slice.call(aboutText.querySelectorAll(".aw")) : [];
  var heroEl = document.querySelector(".hero");
  var lastY = window.pageYOffset, vel = 0, smooth = 0, running = false, hdrY = lastY;

  function updateHeader(y) {
    var probe = 34, theme = "dark";
    for (var i = 0; i < themed.length; i++) {
      var r = themed[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { theme = themed[i].getAttribute("data-theme"); break; }
    }
    var menuOpen = document.body.classList.contains("menu-open");
    topbar.classList.toggle("is-ink", !menuOpen && (theme === "light" || theme === "lime"));
    var down = y > hdrY + 4, up = y < hdrY - 4;
    if (menuOpen || y < 90 || up) topbar.classList.remove("is-hidden");
    else if (down) topbar.classList.add("is-hidden");
    if (down || up) hdrY = y;
  }

  function updateAbout() {
    if (!aboutText || reduce) return;
    var r = aboutText.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.22), 0, 1);
    var n = aboutWords.length;
    for (var i = 0; i < n; i++) {
      var o = 0.16 + 0.84 * clamp((p * 1.15 * n - i) / 5, 0, 1);
      aboutWords[i].style.opacity = o.toFixed(3);
    }
  }

  function updateWarp(v) {
    if (reduce) return;
    var vh = window.innerHeight;
    var sk = clamp(v * 0.09, -7, 7);
    for (var i = 0; i < warps.length; i++) {
      var el = warps[i], r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      var c = ((r.top + r.height / 2) - vh / 2) / vh;
      var rx = clamp(c * -16, -14, 14);
      var sc = 1 - Math.min(Math.abs(v) * 0.0016, 0.05);
      el.style.transform = "rotateX(" + rx.toFixed(2) + "deg) skewY(" + sk.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
    }
  }

  function updateHero(y) {
    if (!heroEl || reduce || y > window.innerHeight * 1.2) return;
    if (wm) wm.style.transform = "translate3d(0," + (y * 0.22).toFixed(1) + "px,0)";
  }

  function frame() {
    var y = window.pageYOffset;
    var dv = y - lastY;
    lastY = y;
    vel = dv;
    smooth += (vel - smooth) * 0.18;
    updateWarp(smooth);
    if (Math.abs(smooth) > 0.05 || Math.abs(vel) > 0.05) window.requestAnimationFrame(frame);
    else { running = false; updateWarp(0); }
  }
  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset;
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var cy = window.pageYOffset;
        updateHeader(cy);
        updateAbout();
        updateHero(cy);
      });
    }
    if (!running && !reduce) { running = true; window.requestAnimationFrame(frame); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { updateAbout(); updateWarp(0); });
  updateHeader(window.pageYOffset);
  updateAbout();
  updateWarp(0);
})();
