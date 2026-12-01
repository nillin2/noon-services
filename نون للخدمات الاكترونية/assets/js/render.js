/* NOON — renderers for services, packages and add-ons (data-driven) */
(function () {
  var D = window.NOON_DATA;
  var t = window.NOON.t;
  var icon = window.NOON_ICON;

  function lang() {
    return window.NOON.lang();
  }

  function tx(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang()] != null ? obj[lang()] : obj.ar || "";
  }

  function list(obj) {
    if (!obj) return [];
    return obj[lang()] || obj.ar || [];
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function waUrl(text) {
    return D.site.whatsappUrl + "?text=" + encodeURIComponent(text);
  }

  function findPackage(id) {
    for (var i = 0; i < D.packages.length; i++) {
      if (D.packages[i].id === id) return D.packages[i];
    }
    return null;
  }

  function checkItem(text, small) {
    return (
      '<li><span class="' +
      (small ? "check" : "check") +
      '">' +
      icon("check") +
      "</span><span>" +
      esc(text) +
      "</span></li>"
    );
  }

  function featureList(items, cls) {
    return (
      '<ul class="check-list ' +
      (cls || "") +
      '">' +
      items.map(function (item) {
        return checkItem(item);
      }).join("") +
      "</ul>"
    );
  }

  function accordion(labelKey, items, count) {
    if (!items || !items.length) return "";
    return (
      '<details class="acc"><summary><span>' +
      esc(t(labelKey)) +
      '</span><span class="acc__count">' +
      count +
      "</span></summary><ul>" +
      items.map(function (item) {
        return "<li>" + esc(item) + "</li>";
      }).join("") +
      "</ul></details>"
    );
  }

  /* ---------------- Services ---------------- */
  function serviceCard(s) {
    return (
      '<a class="service-card' +
      (s.featured ? " service-card--featured" : "") +
      '" href="services.html#' +
      s.id +
      '">' +
      '<span class="service-card__top">' +
      '<span class="service-card__icon">' +
      icon(s.icon) +
      "</span>" +
      (s.featured && s.tag ? '<span class="tag">' + esc(tx(s.tag)) + "</span>" : "") +
      '<span class="service-card__num">' +
      s.num +
      "</span>" +
      "</span>" +
      '<h3 class="service-card__title">' +
      esc(tx(s.title)) +
      "</h3>" +
      '<p class="service-card__desc">' +
      esc(tx(s.short)) +
      "</p>" +
      '<span class="service-card__link">' +
      esc(t("actions.viewService")) +
      icon("arrow", "icon--sm icon--rtl") +
      "</span>" +
      "</a>"
    );
  }

  function renderServicesHome(root) {
    root.innerHTML = D.services.map(serviceCard).join("");
  }

  function serviceDetail(s) {
    var items = list(s.items);
    var cta =
      '<a class="btn btn--primary" href="' +
      waUrl(tx(s.waText)) +
      '" target="_blank" rel="noopener">' +
      icon("whatsapp") +
      "<span>" +
      esc(t("actions.quote")) +
      "</span></a>";

    if (s.packagesAnchor) {
      cta +=
        '<a class="btn btn--ghost" href="packages.html#' +
        s.packagesAnchor +
        '"><span>' +
        esc(t("actions.packages")) +
        "</span></a>";
    }

    return (
      '<section class="service-detail reveal" id="' +
      s.id +
      '">' +
      '<div class="service-detail__head">' +
      '<div class="service-detail__top">' +
      '<span class="service-detail__num">' +
      s.num +
      "</span>" +
      '<span class="service-detail__icon">' +
      icon(s.icon) +
      "</span>" +
      (s.featured && s.tag ? '<span class="tag">' + esc(tx(s.tag)) + "</span>" : "") +
      "</div>" +
      "<h2>" +
      esc(tx(s.title)) +
      "</h2>" +
      '<p class="service-detail__desc">' +
      esc(tx(s.short)) +
      "</p>" +
      "</div>" +
      '<div class="service-detail__body">' +
      '<p class="mini-label">' +
      esc(t("services.itemsLabel")) +
      "</p>" +
      featureList(items, "check-list--2") +
      (s.note
        ? '<div class="note-box">' +
          icon("info") +
          "<span>" +
          esc(tx(s.note)) +
          "</span></div>"
        : "") +
      '<div class="service-detail__actions">' +
      cta +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderServicesList(root) {
    root.innerHTML = D.services.map(serviceDetail).join("");
  }

  /* ---------------- Packages ---------------- */
  function photoCallout() {
    return (
      '<div class="photo-callout">' +
      '<div class="photo-callout__head">' +
      icon("camera") +
      "<span>" +
      esc(t("packages.photo.title")) +
      "</span>" +
      '<span class="tag">' +
      esc(t("packages.photo.optional")) +
      "</span>" +
      "</div>" +
      "<p>" +
      esc(t("packages.photo.text")) +
      "</p>" +
      '<ul class="check-list">' +
      checkItem(t("packages.photo.b1")) +
      checkItem(t("packages.photo.b2")) +
      checkItem(t("packages.photo.b3")) +
      "</ul>" +
      "<p>" +
      esc(t("packages.photo.note")) +
      "</p>" +
      '<button type="button" class="btn btn--wa btn--sm" data-order="complete-event" data-addon="photography">' +
      icon("camera") +
      "<span>" +
      esc(t("packages.photo.cta")) +
      "</span></button>" +
      "</div>"
    );
  }

  function packageCard(p, opts) {
    opts = opts || {};
    var features = list(p.features);
    var options = list(p.options);
    var extras = list(p.extras);
    var prints = list(p.prints);
    var extrasLabel = p.group === "events" ? "pkg.upgrades" : "pkg.paidExtras";

    var actions = "";
    if (opts.buttons !== false) {
      actions =
        '<div class="pkg__actions">' +
        '<button type="button" class="btn btn--primary" data-order="' +
        p.id +
        '" aria-label="' +
        esc(t("actions.order") + " — " + tx(p.name)) +
        '">' +
        esc(t("actions.order")) +
        "</button>" +
        '<button type="button" class="btn btn--ghost" data-order="' +
        p.id +
        '" data-mode="customize">' +
        esc(t("actions.customize")) +
        "</button>" +
        "</div>";
    } else {
      actions =
        '<div class="pkg__actions">' +
        '<a class="btn btn--primary" href="packages.html#order-' +
        p.id +
        '">' +
        esc(t("actions.order")) +
        "</a>" +
        "</div>";
    }

    return (
      '<article class="pkg' +
      (opts.teaser ? " pkg--teaser" : "") +
      '" id="pkg-' +
      p.id +
      '">' +
      '<div class="pkg__head">' +
      "<h3>" +
      esc(tx(p.name)) +
      "</h3>" +
      '<p class="pkg__desc">' +
      esc(tx(p.desc)) +
      "</p>" +
      '<div class="pkg__price"><span class="pkg__price-label">' +
      esc(t("common.price")) +
      '</span><span class="pkg__price-value">' +
      esc(tx(p.price)) +
      "</span></div>" +
      "</div>" +
      featureList(features.slice(0, opts.teaser ? 4 : features.length), "pkg__features") +
      (opts.teaser ? "" : accordion("pkg.options", options, options.length)) +
      (opts.teaser ? "" : accordion(extrasLabel, extras, extras.length)) +
      (opts.teaser ? "" : accordion("pkg.prints", prints, prints.length)) +
      (p.note
        ? '<p class="pkg__note">' +
          icon("info") +
          "<span>" +
          esc(tx(p.note)) +
          "</span></p>"
        : "") +
      (!opts.teaser && p.photoCallout ? photoCallout() : "") +
      actions +
      "</article>"
    );
  }

  function renderGroup(root, group) {
    root.innerHTML = D.packages
      .filter(function (p) {
        return p.group === group;
      })
      .map(function (p) {
        return packageCard(p);
      })
      .join("");
  }

  function renderTeaser(root) {
    var ids = ["personal", "business", "complete-event"];
    root.innerHTML = ids
      .map(function (id) {
        var p = findPackage(id);
        return p ? packageCard(p, { teaser: true, buttons: false }) : "";
      })
      .join("");
  }

  /* ---------------- Add-ons ---------------- */
  function addonCard(a) {
    return (
      '<article class="addon">' +
      '<span class="addon__icon">' +
      icon(a.icon) +
      "</span>" +
      "<h3>" +
      esc(tx(a.title)) +
      "</h3>" +
      "<p>" +
      esc(tx(a.desc)) +
      "</p>" +
      '<span class="addon__tag">' +
      esc(t("common.priceOnRequest")) +
      "</span>" +
      "</article>"
    );
  }

  function renderAddons(root) {
    root.innerHTML = D.addons.map(addonCard).join("");
  }

  function renderFooterServices(root) {
    root.innerHTML = D.services
      .map(function (s) {
        return (
          '<li><a href="services.html#' +
          s.id +
          '">' +
          esc(tx(s.title)) +
          "</a></li>"
        );
      })
      .join("");
  }

  function renderAll() {
    document.querySelectorAll("[data-render]").forEach(function (root) {
      var kind = root.getAttribute("data-render");
      if (kind === "services-home") renderServicesHome(root);
      else if (kind === "services-list") renderServicesList(root);
      else if (kind === "packages-websites") renderGroup(root, "websites");
      else if (kind === "packages-events") renderGroup(root, "events");
      else if (kind === "packages-teaser") renderTeaser(root);
      else if (kind === "addons") renderAddons(root);
      else if (kind === "footer-services") renderFooterServices(root);
    });

    document.dispatchEvent(new CustomEvent("noon:rendered"));
  }

  window.NOON.renderAll = renderAll;
  window.NOON.findPackage = findPackage;
})();
