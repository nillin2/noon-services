/* NOON — UI: theme, language, navigation, reveal, WhatsApp links */
(function () {
  var D = window.NOON_DATA;
  var t = window.NOON.t;
  var root = document.documentElement;
  var body = document.body;
  var themeBtn = document.getElementById("themeToggle");
  var menuBtn = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  var header = document.getElementById("siteHeader");
  var mq = window.matchMedia("(max-width: 899px)");

  /* ---------------- Icons ---------------- */
  function hydrateIcons(scope) {
    (scope || document).querySelectorAll("[data-icon]").forEach(function (el) {
      if (el.firstElementChild) return;
      el.innerHTML = window.NOON_ICON(el.getAttribute("data-icon"));
    });
  }

  /* ---------------- Theme ---------------- */
  function setTheme(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem("noon:theme", theme);
      } catch (e) {}
    }
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0722" : "#15103f");
  }

  setTheme(root.getAttribute("data-theme"), false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    var scheme = window.matchMedia("(prefers-color-scheme: dark)");
    var onScheme = function (event) {
      var saved = null;
      try {
        saved = localStorage.getItem("noon:theme");
      } catch (e) {}
      if (!saved) setTheme(event.matches ? "dark" : "light", false);
    };
    if (scheme.addEventListener) scheme.addEventListener("change", onScheme);
    else if (scheme.addListener) scheme.addListener(onScheme);
  }

  /* ---------------- Language ---------------- */
  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-set-lang");
      if (next !== window.NOON.lang()) window.NOON.setLang(next);
    });
  });

  /* ---------------- WhatsApp links ---------------- */
  function updateWhatsApp() {
    var href = D.site.whatsappUrl + "?text=" + encodeURIComponent(t("wa.default"));
    document.querySelectorAll("[data-wa]").forEach(function (link) {
      link.setAttribute("href", href);
    });
  }

  /* ---------------- Mobile menu ---------------- */
  function isMobile() {
    return mq.matches;
  }

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", t(open ? "a11y.menuClose" : "a11y.menu"));
    }
    if (nav) {
      if (isMobile()) nav.toggleAttribute("inert", !open);
      else nav.removeAttribute("inert");
    }
  }

  function closeMenu() {
    if (body.classList.contains("menu-open")) setMenu(false);
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(!body.classList.contains("menu-open"));
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (!body.classList.contains("menu-open")) return;
    if (header && !header.contains(event.target)) closeMenu();
  });

  function syncMenuMode() {
    if (!nav) return;
    if (isMobile()) {
      setMenu(body.classList.contains("menu-open"));
    } else {
      body.classList.remove("menu-open");
      nav.removeAttribute("inert");
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", t("a11y.menu"));
      }
    }
  }

  if (mq.addEventListener) mq.addEventListener("change", syncMenuMode);
  else if (mq.addListener) mq.addListener(syncMenuMode);
  syncMenuMode();

  /* ---------------- Header scroll state ---------------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Active nav link ---------------- */
  function markActiveNav() {
    var file = window.location.pathname.split("/").pop() || "index.html";
    if (file === "") file = "index.html";
    document.querySelectorAll(".main-nav [data-nav]").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("#")[0];
      if (href === file) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
  }

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      if (el.dataset.revealBound) return;
      el.dataset.revealBound = "1";
      if (io) io.observe(el);
      else el.classList.add("is-visible");
    });
  }

  /* ---------------- Boot ---------------- */
  function init() {
    hydrateIcons(document);
    markActiveNav();
    window.NOON.renderAll();
    window.NOON.applyI18n();
    updateWhatsApp();
    syncMenuMode();
    observeReveals();
  }

  document.addEventListener("noon:rendered", function () {
    observeReveals();
  });

  document.addEventListener("noon:lang", function () {
    window.NOON.renderAll();
    window.NOON.applyI18n();
    updateWhatsApp();
    hydrateIcons(document);
    observeReveals();
    markActiveNav();
    if (menuBtn) {
      menuBtn.setAttribute("aria-label", t(body.classList.contains("menu-open") ? "a11y.menuClose" : "a11y.menu"));
    }
    var page = body.getAttribute("data-page");
    if (page) {
      var canonical = document.querySelector('link[rel="canonical"]');
      if (canonical && canonical.dataset.base) {
        canonical.setAttribute("href", canonical.dataset.base + (window.NOON.lang() === "en" ? "?lang=en" : ""));
      }
    }
  });

  init();
})();
