(function () {
  "use strict";

  var config = window.SITE_CONFIG || { prices: {}, paymentLinks: {}, freeCallUrl: "" };

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    var mq = window.matchMedia("(min-width: 62em)");
    var onMq = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 4); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Prices from config ---------- */
  function formatPrice(n) {
    return "£" + (Number.isInteger(n) ? String(n) : n.toFixed(2));
  }
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var p = config.prices && config.prices[el.getAttribute("data-price")];
    if (typeof p === "number" && p > 0) el.textContent = formatPrice(p);
  });

  /* ---------- Free call links ---------- */
  if (config.freeCallUrl) {
    document.querySelectorAll("[data-free-call]").forEach(function (a) {
      a.href = config.freeCallUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById("enquiry-form");
  if (form) initEnquiryForm(form);

  function initEnquiryForm(form) {
    var status = document.getElementById("form-status");
    var submit = form.querySelector('button[type="submit"]');

    // Preselect the enquiry type from ?type=call
    var params = new URLSearchParams(window.location.search);
    var typeSelect = form.querySelector("#enquiry-type");
    if (typeSelect && params.get("type") === "call") typeSelect.value = "Free introductory call";
    var levelSelect = form.querySelector("#level");
    if (levelSelect && params.get("level")) {
      var lv = params.get("level") === "alevel" ? "A level" : params.get("level") === "gcse" ? "GCSE" : "";
      if (lv) levelSelect.value = lv;
    }

    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name."; },
      email: function (v) {
        if (!v.trim()) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address, like name@example.com.";
      },
      level: function (v) { return v ? "" : "Please choose GCSE, A level or not sure."; },
      message: function (v) { return v.trim().length >= 10 ? "" : "Please add a short message (at least 10 characters)."; }
    };

    function validateField(input) {
      var rule = rules[input.name];
      if (!rule) return true;
      var msg = rule(input.value);
      var err = document.getElementById(input.id + "-error");
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
      return !msg;
    }

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      input.addEventListener("blur", function () { if (input.value) validateField(input); });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validateField(input);
      });
    });

    function showStatus(kind, title, body) {
      status.innerHTML = "";
      var box = document.createElement("div");
      box.className = "notice notice--" + kind;
      var h = document.createElement("h2");
      h.textContent = title;
      box.appendChild(h);
      var p = document.createElement("p");
      p.innerHTML = body;
      box.appendChild(p);
      status.appendChild(box);
      status.setAttribute("tabindex", "-1");
      status.focus({ preventScroll: true });
      status.scrollIntoView({ block: "center", behavior: "smooth" });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        if (input && !validateField(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = "Sending…";

      var body = new URLSearchParams(new FormData(form)).toString();
      fetch(form.getAttribute("action") === "/thanks.html" ? "/" : form.action, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        form.hidden = true;
        showStatus("success", "Thank you, your enquiry has been sent",
          "I will reply to the email address you gave within one to three days. If it is urgent, you can also email <a href=\"mailto:mahamudtutors@gmail.com\">mahamudtutors@gmail.com</a>.");
      }).catch(function () {
        showStatus("error", "Sorry, your message could not be sent",
          "Nothing was delivered. Please try again in a moment, or email me directly at <a href=\"mailto:mahamudtutors@gmail.com\">mahamudtutors@gmail.com</a>.");
      }).then(function () {
        submit.disabled = false;
        submit.textContent = label;
      });
    });
  }

  /* ---------- Booking and payment ---------- */
  var booking = document.getElementById("booking");
  if (booking) initBooking(booking);

  function initBooking(root) {
    var levelInputs = root.querySelectorAll('input[name="book-level"]');
    var tierInputs = root.querySelectorAll('input[name="book-tier"]');
    var formatInputs = root.querySelectorAll('input[name="book-format"]');
    var dayInputs = root.querySelectorAll('input[name="book-day"]');
    var timeInputs = root.querySelectorAll('input[name="book-time"]');
    var tierBox = document.getElementById("tier-choice");
    var qty = root.querySelector("#book-qty");
    var out = {
      title: document.getElementById("sum-title"),
      format: document.getElementById("sum-format"),
      rate: document.getElementById("sum-rate"),
      qty: document.getElementById("sum-qty"),
      total: document.getElementById("sum-total"),
      when: document.getElementById("sum-when"),
      pay: document.getElementById("pay-button"),
      note: document.getElementById("pay-note")
    };

    function checked(list) {
      for (var i = 0; i < list.length; i++) if (list[i].checked) return list[i].value;
      return list.length ? list[0].value : "";
    }

    function picked(list) {
      var out = [];
      for (var i = 0; i < list.length; i++) if (list[i].checked) out.push(list[i]);
      return out;
    }
    function labels(list) { return list.map(function (i) { return i.nextElementSibling.textContent; }); }

    function update() {
      var days = picked(dayInputs), times = picked(timeInputs);
      var level = checked(levelInputs);
      var tier = checked(tierInputs) || "higher";
      var format = checked(formatInputs);
      var n = parseInt(qty.value, 10) || 1;
      var price = config.prices && config.prices[level];
      var link = config.paymentLinks && config.paymentLinks[level];
      var hasPrice = typeof price === "number" && price > 0;
      var isGcse = level === "gcse";

      if (tierBox) tierBox.hidden = !isGcse;
      out.title.textContent = isGcse ? "GCSE Maths, " + (tier === "foundation" ? "Foundation" : "Higher") : "A level Maths";
      out.format.textContent = format === "in-person" ? "In person, West London" : "Online, one-to-one";
      out.qty.textContent = n + " \u00d7 1 hour";
      out.rate.textContent = hasPrice ? formatPrice(price) + " per hour" : "Price to be confirmed";
      out.total.textContent = hasPrice ? formatPrice(price * n) : "TBC";
      if (out.when) {
        var w = labels(days).join(", ");
        var t = labels(times).join(", ").toLowerCase();
        out.when.textContent = w || t ? (w || "Any day") + (t ? ", " + t : "") : "Not chosen yet";
      }

      if (link && hasPrice) {
        var ref = [level, isGcse ? tier : "na", format, n].join("-");
        var dv = days.map(function (i) { return i.value; }).join("-");
        var tv = times.map(function (i) { return i.value; }).join("-");
        if (dv) ref += "_" + dv;
        if (tv) ref += "_" + tv;
        out.pay.href = link + (link.indexOf("?") === -1 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(ref);
        out.pay.removeAttribute("aria-disabled");
        out.pay.removeAttribute("tabindex");
        out.pay.textContent = "Pay with Stripe";
        out.note.textContent = "You\u2019ll go to Stripe\u2019s secure checkout. Check the number of lessons there before you pay.";
      } else {
        out.pay.removeAttribute("href");
        out.pay.setAttribute("aria-disabled", "true");
        out.pay.setAttribute("tabindex", "-1");
        out.pay.textContent = "Online payment not yet available";
        out.note.textContent = "Card payment is being set up. Book your free call and payment will be arranged with you directly.";
      }
    }

    [levelInputs, tierInputs, formatInputs, dayInputs, timeInputs].forEach(function (list) {
      [].forEach.call(list, function (i) { i.addEventListener("change", update); });
    });
    qty.addEventListener("change", update);
    out.pay.addEventListener("click", function (e) {
      if (out.pay.getAttribute("aria-disabled") === "true") e.preventDefault();
    });

    var params = new URLSearchParams(window.location.search);
    var want = params.get("level");
    if (want === "alevel" || want === "gcse") {
      var el = root.querySelector('input[name="book-level"][value="' + want + '"]');
      if (el) el.checked = true;
    }
    update();
  }
})();
