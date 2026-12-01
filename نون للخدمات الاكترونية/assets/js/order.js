/* NOON — per-package order form -> WhatsApp message (no auto-send, no payment) */
(function () {
  var D = window.NOON_DATA;
  var t = window.NOON.t;
  var icon = window.NOON_ICON;

  var dialog = document.getElementById("orderDialog");
  if (!dialog) return;

  var form = document.getElementById("orderForm");
  var titleEl = document.getElementById("orderTitle");
  var pkgNameEl = document.getElementById("orderPkgName");
  var pkgPriceEl = document.getElementById("orderPkgPrice");
  var fieldsEl = document.getElementById("orderFields");
  var addonsEl = document.getElementById("orderAddons");
  var addonsWrap = document.getElementById("orderAddonsWrap");
  var statusEl = document.getElementById("orderStatus");
  var statusLink = document.getElementById("orderStatusLink");
  var nameInput = document.getElementById("orderName");
  var nameField = nameInput ? nameInput.closest(".field") : null;
  var nameError = document.getElementById("nameError");
  var ideaInput = document.getElementById("orderIdea");
  var notesInput = document.getElementById("orderNotes");

  var currentPackage = null;
  var mode = "order";
  var lastUrl = "";

  var SCHEMA = {
    website: [
      { key: "siteType", type: "select", label: "of.siteType", options: ["profile", "personalSite", "businessSite", "restaurantSite", "other"] },
      { key: "pages", type: "select", label: "of.pages", options: ["p1", "p35", "p58", "p8plus", "unsure"] },
      { key: "siteLang", type: "select", label: "of.siteLang", options: ["ar", "arEn"] },
      { key: "theme", type: "select", label: "of.theme", options: ["light", "lightDark"] },
      { key: "style", type: "select", label: "of.style", options: ["minimal", "modern", "creative", "formal", "unsure"] },
      { key: "colors", type: "text", label: "of.colors", placeholder: "ph.colors" }
    ],
    event: [
      { key: "eventType", type: "select", label: "of.eventType", options: ["graduation", "birthday", "henna", "wedding", "newborn", "special"] },
      { key: "eventDate", type: "date", label: "of.eventDate" },
      { key: "style", type: "select", label: "of.style", options: ["soft", "luxury", "fun", "childish", "modern"] },
      { key: "colors", type: "text", label: "of.colors", placeholder: "ph.colors" },
      { key: "printCount", type: "select", label: "of.printCount", options: "print" },
      { key: "wantsPage", type: "select", label: "of.wantsPage", options: ["yes", "no", "unsure"] },
      { key: "wantsVideo", type: "select", label: "of.wantsVideo", options: ["yes", "no", "unsure"] },
      { key: "wantsPhoto", type: "select", label: "of.wantsPhoto", options: ["yes", "no", "unsure"] }
    ]
  };

  var PRINT_MAP = { "3": "three", "5": "five", "8": "eight" };

  function tx(obj) {
    return window.NOON.L(obj);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function schemaFor(pkg) {
    return SCHEMA[pkg.form] || SCHEMA.website;
  }

  function optionKeys(field, pkg) {
    if (field.options === "print") {
      var list = (pkg.printOptions || ["3"]).map(function (n) {
        return PRINT_MAP[n] || "three";
      });
      return list.concat(["otherCount"]);
    }
    return field.options || [];
  }

  function fieldHtml(field, pkg) {
    var id = "of-" + field.key;
    var label = '<label for="' + id + '">' + esc(t(field.label)) + "</label>";

    if (field.type === "select") {
      var options =
        '<option value="">' + esc(t("order.choose")) + "</option>" +
        optionKeys(field, pkg)
          .map(function (value) {
            return '<option value="' + value + '">' + esc(t("opt." + value)) + "</option>";
          })
          .join("");
      return (
        '<div class="field" data-field="' + field.key + '">' +
        label +
        '<div class="select-wrap"><select id="' + id + '" name="' + field.key + '">' + options + "</select>" + icon("chevron") + "</div>" +
        "</div>"
      );
    }

    if (field.type === "date") {
      return '<div class="field" data-field="' + field.key + '">' + label + '<input id="' + id + '" name="' + field.key + '" type="date">' + "</div>";
    }

    return (
      '<div class="field" data-field="' + field.key + '">' +
      label +
      '<input id="' + id + '" name="' + field.key + '" type="text" placeholder="' +
      esc(t(field.placeholder || "ph.colors")) +
      '">' +
      "</div>"
    );
  }

  function snapshotFields() {
    var data = {};
    fieldsEl.querySelectorAll("[name]").forEach(function (el) {
      data[el.name] = el.value;
    });
    return data;
  }

  function renderFields(keep) {
    if (!currentPackage) return;
    var values = keep ? snapshotFields() : {};
    var schema = schemaFor(currentPackage);
    fieldsEl.innerHTML = schema.map(function (field) {
      return fieldHtml(field, currentPackage);
    }).join("");

    if (keep) {
      Object.keys(values).forEach(function (key) {
        var el = fieldsEl.querySelector('[name="' + key + '"]');
        if (el) el.value = values[key];
      });
    }
  }

  function relevantAddons() {
    if (!currentPackage) return [];
    return D.addons.filter(function (a) {
      return !a.groups || a.groups.indexOf(currentPackage.group) !== -1;
    });
  }

  function renderAddons(preChecked, keepChecked) {
    if (!currentPackage) return;
    var checked = [];
    if (keepChecked) {
      form.querySelectorAll('input[name="addons"]:checked').forEach(function (el) {
        checked.push(el.value);
      });
    }
    if (preChecked && checked.indexOf(preChecked) === -1) checked.push(preChecked);

    addonsEl.innerHTML = relevantAddons()
      .map(function (a) {
        return (
          '<label class="addon-check">' +
          '<input type="checkbox" name="addons" value="' + a.id + '"' + (checked.indexOf(a.id) !== -1 ? " checked" : "") + ">" +
          '<span class="addon-check__box">' + icon("check") + "</span>" +
          '<span class="addon-check__text"><strong>' + esc(tx(a.title)) + "</strong><small>" +
          esc(t("common.priceOnRequest")) +
          "</small></span></label>"
        );
      })
      .join("");
  }

  function renderSummary() {
    if (!currentPackage) return;
    pkgNameEl.textContent = tx(currentPackage.name);
    pkgPriceEl.textContent = tx(currentPackage.price);
    titleEl.textContent = t(mode === "customize" ? "order.titleCustom" : "order.title");
  }

  function clearStatus() {
    statusEl.hidden = true;
    lastUrl = "";
  }

  function showNameError(show) {
    if (!nameField || !nameError) return;
    nameField.classList.toggle("has-error", !!show);
    nameError.hidden = !show;
    nameInput.setAttribute("aria-invalid", show ? "true" : "false");
    if (show) window.NOON.applyI18n();
  }

  function open(id, opts) {
    var pkg = window.NOON.findPackage(id);
    if (!pkg) return;
    currentPackage = pkg;
    mode = opts && opts.mode === "customize" ? "customize" : "order";

    renderSummary();
    renderFields(false);
    renderAddons(opts && opts.addon, false);
    clearStatus();
    showNameError(false);

    if (!dialog.open) dialog.showModal();
    document.body.classList.add("modal-open");

    if (mode === "customize") {
      window.setTimeout(function () {
        addonsWrap.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 80);
    }
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  function buildMessage() {
    var lang = window.NOON.lang();
    var sep = lang === "ar" ? "، " : ", ";
    var name = nameInput.value.trim();
    var lines = [];

    lines.push(t("order.msgHello") + " " + tx(currentPackage.name) + ".");
    lines.push("");
    lines.push(t("order.msgPrice") + ": " + tx(currentPackage.price) + ".");
    lines.push(t("order.name") + ": " + name);

    if (mode === "customize") lines.push(t("order.msgMode"));

    schemaFor(currentPackage).forEach(function (field) {
      var el = form.querySelector('[name="' + field.key + '"]');
      if (!el || !el.value) return;
      var value = field.type === "select" && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value;
      lines.push(t(field.label) + ": " + value);
    });

    var addons = [];
    form.querySelectorAll('input[name="addons"]:checked').forEach(function (el) {
      var addon = D.addons.filter(function (a) {
        return a.id === el.value;
      })[0];
      if (addon) addons.push(tx(addon.title));
    });
    if (addons.length) {
      lines.push(t("order.addons") + ": " + addons.join(sep) + " — " + t("order.msgAddonsPrice"));
    }

    var idea = ideaInput.value.trim();
    if (idea) lines.push(t("order.idea") + ": " + idea);

    var notes = notesInput.value.trim();
    if (notes) lines.push(t("order.notesShort") + ": " + notes);

    lines.push("");
    lines.push(t("order.msgClosing"));

    return lines.join("\n");
  }

  function waLink(message) {
    return D.site.whatsappUrl + "?text=" + encodeURIComponent(message);
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-order]");
    if (trigger) {
      event.preventDefault();
      open(trigger.getAttribute("data-order"), {
        mode: trigger.getAttribute("data-mode") || "order",
        addon: trigger.getAttribute("data-addon")
      });
      return;
    }

    var closer = event.target.closest("[data-close]");
    if (closer) {
      event.preventDefault();
      close();
    }
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("close", function () {
    document.body.classList.remove("modal-open");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!currentPackage) return;

    if (!nameInput.value.trim()) {
      showNameError(true);
      nameInput.focus();
      return;
    }
    showNameError(false);

    lastUrl = waLink(buildMessage());
    statusLink.href = lastUrl;
    statusEl.hidden = false;
    statusEl.scrollIntoView({ block: "nearest", behavior: "smooth" });

    window.open(lastUrl, "_blank", "noopener");
  });

  form.addEventListener("input", function (event) {
    if (event.target === nameInput && nameInput.value.trim()) showNameError(false);
    if (!statusEl.hidden) clearStatus();
  });

  document.addEventListener("noon:lang", function () {
    if (!currentPackage) return;
    renderSummary();
    renderFields(true);
    renderAddons(null, true);
    if (!statusEl.hidden && lastUrl) {
      lastUrl = waLink(buildMessage());
      statusLink.href = lastUrl;
    }
  });

  /* ---------------- Deep links (#order-...) ---------------- */
  function handleHash() {
    var match = /^#order-([a-z0-9-]+)$/.exec(window.location.hash);
    if (!match) return;
    open(match[1]);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  window.addEventListener("hashchange", handleHash);
  handleHash();

  window.NOON.openOrder = open;
})();
