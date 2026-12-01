/* NOON — boot: apply saved language & theme before first paint (no flash) */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var theme = null;
  try {
    theme = localStorage.getItem("noon:theme");
  } catch (e) {}

  if (theme !== "light" && theme !== "dark") {
    theme =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }
  root.setAttribute("data-theme", theme);

  var lang = null;
  var match = /[?&]lang=(ar|en)\b/.exec(window.location.search);
  if (match) {
    lang = match[1];
    try {
      localStorage.setItem("noon:lang", lang);
    } catch (e) {}
  } else {
    try {
      lang = localStorage.getItem("noon:lang");
    } catch (e) {}
  }
  if (lang !== "en") lang = "ar";

  root.setAttribute("lang", lang);
  root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  root.setAttribute("data-lang", lang);
})();
