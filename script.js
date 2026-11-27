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
    } catch (e) {
      return "";
    }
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

  function icon(name) {
    var body = {
      phone: '<path d="M6.6 3h3l1.2 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/>',
      whatsapp: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/><path d="M9.4 9.2c.3 3 2.6 5.3 5.6 5.6l1-1.6-2.1-1-1 1c-1.2-.5-2.1-1.4-2.6-2.6l1-1-1-2.1-1.9.7Z"/>',
      pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
      check: '<path d="m5 12 4 4 10-10"/>',
      star: '<path d="M12 17.27 18.18 21l1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21Z"/>',
      person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>'
    }[name] || '<circle cx="12" cy="12" r="8"/>';

    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function heroArt() {
    return '<svg viewBox="0 0 320 240" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="pulse" x1="0" y1="0" x2="1" y2="1">' +
      '<stop stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".2"/>' +
      "</linearGradient></defs>" +
      '<circle cx="160" cy="120" r="98" stroke="currentColor" stroke-opacity=".14"/>' +
      '<circle cx="160" cy="120" r="66" stroke="currentColor" stroke-opacity=".26"/>' +
      '<path d="M10 168c42 0 42-44 84-44s42 44 84 44 42-44 84-44 42 44 48 44" ' +
      'stroke="currentColor" stroke-opacity=".3" stroke-width="2"/>' +
      '<path d="M12 122h58l18-48 30 94 26-64 18 18h146" stroke="url(#pulse)" stroke-width="7" ' +
      'stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="160" cy="120" r="10" fill="currentColor"/>' +
      "</svg>";
  }

  function sectionHead(title, subtitle) {
    return '<div class="section__head reveal"><div class="section__eyebrow">' + esc(title) + "</div>" +
      "<h2>" + esc(title) + "</h2>" +
      (subtitle ? "<p>" + esc(subtitle) + "</p>" : "") + "</div>";
  }

  /* ---------- page ---------- */
  var html = "";

  html += '<a class="skip-link" href="#main">' + esc(l.skipToContent) + "</a>";

  /* top bar */
  var initials = String(b.name || "").split(/\s+/).map(function (w) {
    return w.charAt(0);
  }).slice(0, 2).join("").toUpperCase();
  html += '<header class="topbar"><div class="wrap topbar__inner">' +
    '<div class="brand"><div class="brand__mark">' + esc(initials) + "</div>" +
    '<div class="brand__name">' + esc(b.name) + "</div></div>" +
    '<span class="status">' + esc(b.locality) + "</span>" +
    "</div></header>";

  /* hero */
  html += '<section class="hero" id="main"><div class="wrap hero__inner">' +
    '<div class="hero__copy reveal">' +
    '<span class="eyebrow">' + esc(l.heroEyebrow) + "</span>" +
    "<h1>" + esc(l.heroHeadline) + "</h1>" +
    '<p class="hero__tagline">' + esc(b.tagline) + "</p>" +
    '<div class="hero__meta">' + icon("star") +
    "<span><strong>" + esc(l.ratingLabel) + ": " + esc(b.rating) + "</strong> · " +
    esc(b.reviewCount) + "</span></div>" +
    '<div class="hero__actions">' +
    linkOrInert(waUrl(b.whatsappMessage), "btn btn--primary", icon("whatsapp") + "<span>" + esc(l.heroCta) + "</span>", m.sampleNote) +
    linkOrInert(telUrl(b.phone), "btn btn--ghost", icon("phone") + "<span>" + esc(l.heroSecondary) + "</span>", m.sampleNote) +
    "</div>" +
    '<ul class="hero__highlights">' +
    (data.hero && data.hero.highlights || []).map(function (h) {
      return "<li>" + esc(h) + "</li>";
    }).join("") +
    "</ul>" +
    "</div>" +
    '<div class="hero__art reveal" aria-hidden="true">' + heroArt() + "</div>" +
    "</div></section>";

  /* services — price list in tabs */
  var tabs = data.serviceTabs || [];
  html += '<section class="section" id="services"><div class="wrap">' +
    sectionHead(l.servicesTitle, l.servicesSubtitle) +
    '<div class="tabs reveal" data-tabs>' +
    '<div class="tablist" role="tablist" aria-label="' + esc(l.servicesTabsLabel) + '">';

  tabs.forEach(function (tab, i) {
    html += '<button class="tab" type="button" role="tab" id="tab-' + esc(tab.id) +
      '" aria-controls="panel-' + esc(tab.id) + '" aria-selected="' + (i === 0 ? "true" : "false") +
      '" tabindex="' + (i === 0 ? "0" : "-1") + '">' + esc(tab.label) + "</button>";
  });
  html += "</div>";

  tabs.forEach(function (tab, i) {
    html += '<div class="tabpanel tabpanel--card" role="tabpanel" id="panel-' + esc(tab.id) +
      '" aria-labelledby="tab-' + esc(tab.id) + '" tabindex="0"' + (i === 0 ? "" : " hidden") + ">" +
      '<ul class="price-list">';
    (tab.items || []).forEach(function (item) {
      html += '<li class="price-row">' +
        '<div class="price-row__name">' + esc(item.name) + "</div>" +
        '<div class="price-row__detail">' + esc(item.detail) + "</div>" +
        '<div class="price-row__price">' + esc(item.price) + "</div>" +
        "</li>";
    });
    html += "</ul>" +
      '<p class="note">' + esc(l.priceNote) + "</p>" +
      '<div style="margin-top:18px">' +
      linkOrInert(waUrl((b.whatsappMessage || "") + " — I would like to know more about " + tab.label),
        "btn btn--ghost btn--small", icon("whatsapp") + "<span>" + esc(l.enquireLabel) + "</span>", m.sampleNote) +
      "</div></div>";
  });
  html += "</div></div></section>";

  /* trainers */
  html += '<section class="section section--tint" id="trainers"><div class="wrap">' +
    sectionHead(l.trainersTitle, l.trainersSubtitle) +
    '<div class="trainers">';
  (data.trainers || []).forEach(function (t) {
    html += '<article class="card trainer reveal">' +
      '<div class="trainer__avatar tone-' + tone(t.tone) + '">' + icon("person") + "</div>" +
      "<h3>" + esc(t.name) + "</h3>" +
      '<div class="trainer__role">' + esc(t.role) + "</div>" +
      '<p class="trainer__focus">' + esc(t.focus) + "</p>" +
      "</article>";
  });
  html += "</div></div></section>";

  /* gallery */
  html += '<section class="section" id="gallery"><div class="wrap">' +
    sectionHead(l.galleryTitle, l.gallerySubtitle) +
    '<div class="gallery">';
  (data.gallery || []).forEach(function (g) {
    html += '<div class="tile reveal">' +
      '<div class="tile__art tone-' + tone(g.tone) + '"></div>' +
      '<span class="tile__tag">' + esc(g.tag) + "</span>" +
      '<span class="tile__label">' + esc(g.label) + "</span>" +
      "</div>";
  });
  html += "</div></div></section>";

  /* packages — one highlighted */
  html += '<section class="section section--tint" id="packages"><div class="wrap">' +
    sectionHead(l.packagesTitle, l.packagesSubtitle) +
    '<div class="packages">';
  (data.packages || []).forEach(function (p) {
    var featured = p.featured === true;
    html += '<article class="card package' + (featured ? " package--featured" : "") + ' reveal">' +
      (featured ? '<span class="package__badge">' + esc(l.featuredTag) + "</span>" : '<span class="package__spacer"></span>') +
      '<h3 class="package__name">' + esc(p.name) + "</h3>" +
      '<div class="package__price">' + esc(p.price) + "</div>" +
      '<div class="package__per">' + esc(p.per) + "</div>" +
      '<p class="package__blurb">' + esc(p.blurb) + "</p>" +
      '<ul class="package__features">';
    (p.features || []).forEach(function (f) {
      html += "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>";
    });
    html += "</ul>" +
      linkOrInert(waUrl((b.whatsappMessage || "") + " — I am interested in the " + p.name + " plan"),
        "btn " + (featured ? "btn--primary" : "btn--ghost"),
        icon("whatsapp") + "<span>" + esc(l.packageCta) + "</span>", m.sampleNote) +
      "</article>";
  });
  html += "</div>" +
    '<p class="note">' + esc(l.packageNote) + "</p>" +
    "</div></section>";

  /* timings */
  html += '<section class="section" id="timings"><div class="wrap">' +
    sectionHead(l.timingsTitle, l.timingsSubtitle) +
    '<div class="timings"><div class="timing-list reveal">';
  (data.timings || []).forEach(function (t) {
    var closed = !t.slots || !t.slots.length;
    html += '<div class="timing-row' + (closed ? " timing-row--closed" : "") + '">' +
      '<div class="timing-row__day">' + esc(t.day) + "</div>" +
      '<div class="timing-row__slots">' +
      (closed ? esc(l.closedLabel) : esc(t.slots.join(" · "))) +
      "</div></div>";
  });
  html += "</div>" +
    '<aside class="timings__aside reveal"><div class="section__eyebrow">' + esc(b.name) + "</div>" +
    "<p>" + esc(b.intro) + "</p>" +
    '<p class="note">' + esc(l.timingsNote) + "</p>" +
    "</aside></div></div></section>";

  /* reviews */
  html += '<section class="section section--tint" id="reviews"><div class="wrap">' +
    sectionHead(l.reviewsTitle, l.reviewsSubtitle) +
    '<div class="reviews">';
  (data.reviews || []).forEach(function (r) {
    html += '<article class="card review reveal">' +
      '<div class="review__quote" aria-hidden="true">“</div>' +
      "<p>" + esc(r.text) + "</p>" +
      '<div class="review__author">' + esc(r.author) + "</div>" +
      "</article>";
  });
  html += '</div><p class="reviews__note">' + esc(l.reviewsSubtitle) + "</p>" +
    "</div></section>";

  /* visit / map */
  html += '<section class="section" id="visit"><div class="wrap visit">' +
    '<div class="visit__info reveal">' +
    '<div class="section__head"><div class="section__eyebrow">' + esc(l.mapTitle) + "</div>" +
    "<h2>" + esc(l.mapTitle) + "</h2><p>" + esc(l.mapSubtitle) + "</p></div>" +
    '<div class="visit__row">' + icon("pin") +
    '<div><div class="visit__label">' + esc(l.addressTitle) + "</div>" +
    '<div class="visit__value">' + esc(b.address) + "</div></div></div>" +
    linkOrInert(httpUrl(b.mapLink), "btn btn--primary", icon("pin") + "<span>" + esc(l.directions) + "</span>", m.sampleNote) +
    "</div>" +
    '<div class="map-card reveal" aria-hidden="true">' +
    '<div class="map-card__pin">' + icon("pin") + "</div>" +
    '<div class="map-card__hint">' + esc(b.locality) + "</div>" +
    "</div></div></section>";

  /* footer */
  html += '<footer class="footer"><div class="wrap">' +
    '<div class="footer__brand">' + esc(b.name) + "</div>" +
    '<div class="footer__note">' + esc(l.footerNotePrefix) + esc(d.name) + " | " + esc(d.number) + "</div>" +
    '<p class="footer__sample">' + esc(m.sampleNote || l.sampleNote) + "</p>" +
    "</div></footer>";

  app.innerHTML = html;

  /* sticky mobile action bar */
  bar.innerHTML = '<div class="action-bar__inner">' +
    linkOrInert(telUrl(b.phone), "btn btn--primary btn--block", icon("phone") + "<span>" + esc(l.call) + "</span>", m.sampleNote) +
    linkOrInert(waUrl(b.whatsappMessage), "btn btn--ghost btn--block", icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>", m.sampleNote) +
    "</div>";

  /* document metadata */
  document.title = l.pageTitle || b.name || "";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", b.tagline || "");

  /* ---------- behaviour ---------- */
  document.addEventListener("click", function (event) {
    var inert = event.target.closest && event.target.closest('[data-inert="true"]');
    if (inert) event.preventDefault();
  });

  /* accessible tabs */
  Array.prototype.forEach.call(document.querySelectorAll("[data-tabs]"), function (group) {
    var tablist = group.querySelector('[role="tablist"]');
    var tabsList = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    if (!tablist || !tabsList.length) return;

    function activate(tab) {
      tabsList.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    }

    tablist.addEventListener("click", function (event) {
      var tab = event.target.closest && event.target.closest('[role="tab"]');
      if (tab && group.contains(tab)) activate(tab);
    });

    tablist.addEventListener("keydown", function (event) {
      var current = tabsList.indexOf(document.activeElement);
      if (current < 0) return;
      var next = null;
      if (event.key === "ArrowRight") next = (current + 1) % tabsList.length;
      if (event.key === "ArrowLeft") next = (current - 1 + tabsList.length) % tabsList.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabsList.length - 1;
      if (next === null) return;
      event.preventDefault();
      tabsList[next].focus();
      activate(tabsList[next]);
    });
  });

  /* subtle scroll reveals, gently staggered per group */
  var reveals = document.querySelectorAll(".reveal");
  Array.prototype.forEach.call(document.querySelectorAll("body *"), function (parent) {
    var group = Array.prototype.filter.call(parent.children, function (el) {
      return el.classList && el.classList.contains("reveal");
    });
    group.forEach(function (el, i) {
      el.style.setProperty("--reveal-delay", Math.min(i, 5) * 70 + "ms");
    });
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var target = entry.target;
          observer.unobserve(target);
          requestAnimationFrame(function () { target.classList.add("is-visible"); });
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    Array.prototype.forEach.call(reveals, function (el) { observer.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-visible"); });
  }
})();
