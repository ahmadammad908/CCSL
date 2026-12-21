document.addEventListener("DOMContentLoaded", function () {
  var $ = function (s, c) {
    return Array.prototype.slice.call((c || document).querySelectorAll(s));
  };
  var cfg = window.CCSL || {};

  /* ---------- Navigation ---------- */
  var toggle = document.querySelector(".menu-toggle"),
    nav = document.getElementById("nav");

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setNavOpen(!nav.classList.contains("open"));
    });

    // Escape pe animated close
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setNavOpen(false);
      }
    });
  }

  function closeAll(except) {
    $(".nav-item").forEach(function (i) {
      var b = i.querySelector(".nav-btn");
      if (i !== except) {
        i.classList.remove("open");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }
  function isDesktopHover() {
    var hamburgerHidden =
      !toggle || window.getComputedStyle(toggle).display === "none";
    return (
      hamburgerHidden &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }
  $(".nav-item").forEach(function (item) {
    var b = item.querySelector(".nav-btn");
    if (!b) return;
    var closeTimer = null;
    item.addEventListener("mouseenter", function () {
      if (!isDesktopHover()) return;
      clearTimeout(closeTimer);
      closeAll(item);
      item.classList.add("open");
      b.setAttribute("aria-expanded", "true");
    });
    item.addEventListener("mouseleave", function () {
      if (!isDesktopHover()) return;
      closeTimer = setTimeout(function () {
        item.classList.remove("open");
        b.setAttribute("aria-expanded", "false");
      }, 150);
    });
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var o = isDesktopHover() ? true : !item.classList.contains("open");
      closeAll(item);
      item.classList.toggle("open", o);
      b.setAttribute("aria-expanded", o);
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        item.classList.remove("open");
        b.setAttribute("aria-expanded", "false");
        b.focus();
      }
    });
  });
  document.addEventListener("click", function () {
    closeAll();
  });

  /* ---------- Accordion ---------- */
  $(".acc").forEach(function (acc, n) {
    var b = acc.querySelector("button"),
      p = acc.querySelector(".panel");
    if (!b || !p) return;
    p.id = p.id || "acc-panel-" + n;
    b.setAttribute("aria-controls", p.id);
    p.hidden = b.getAttribute("aria-expanded") !== "true";
    b.addEventListener("click", function () {
      var o = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", !o);
      p.hidden = o;
    });
  });

  /* ---------- Tabs ---------- */
  $(".tabs").forEach(function (t, n) {
    var tabs = $("[role=tab]", t),
      panels = $("[role=tabpanel]", t);
    tabs.forEach(function (x, j) {
      if (!panels[j]) return;
      panels[j].id = panels[j].id || "tabpanel-" + n + "-" + j;
      x.id = x.id || "tab-" + n + "-" + j;
      x.setAttribute("aria-controls", panels[j].id);
      panels[j].setAttribute("aria-labelledby", x.id);
    });
    function sel(i) {
      tabs.forEach(function (x, j) {
        x.setAttribute("aria-selected", i === j);
        x.tabIndex = i === j ? 0 : -1;
        if (panels[j]) panels[j].hidden = i !== j;
      });
    }
    tabs.forEach(function (x, i) {
      x.addEventListener("click", function () {
        sel(i);
      });
      x.addEventListener("keydown", function (e) {
        var k =
          e.key === "ArrowRight"
            ? (i + 1) % tabs.length
            : e.key === "ArrowLeft"
              ? (i + tabs.length - 1) % tabs.length
              : -1;
        if (k > -1) {
          sel(k);
          tabs[k].focus();
        }
      });
    });
    sel(0);
  });

  /* ---------- Hero image slider ---------- */
  $(".hero2-img.slider").forEach(function (slider) {
    var slides = $(".slide", slider);
    if (!slides.length) return;
    slides[0].classList.add("is-active");
    if (slides.length < 2) return;
    slides.forEach(function (img) {
      img.loading = "eager";
      img.decoding = "async";
      if (img.decode) img.decode().catch(function () {});
    });
    var INTERVAL = 2500;
    var current = 0,
      timer = null;
    function show(next) {
      slides.forEach(function (s) {
        s.classList.remove("is-active", "is-prev");
      });
      slides[current].classList.add("is-prev");
      slides[next].classList.add("is-active");
      current = next;
    }
    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
    }
    function start() {
      stop();
      timer = setInterval(function () {
        show((current + 1) % slides.length);
      }, INTERVAL);
    }
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });
    start();
  });

  /* ---------- Inquiry forms ---------- */
  $("form[data-inquiry]").forEach(function (f) {
    var st = f.querySelector(".form-status");
    var btn = f.querySelector("button[type=submit]");

    var hp = document.createElement("input");
    hp.type = "text";
    hp.name = "website";
    hp.tabIndex = -1;
    hp.autocomplete = "off";
    hp.setAttribute("aria-hidden", "true");
    hp.style.cssText =
      "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
    f.appendChild(hp);

    function say(msg, ok) {
      st.textContent = msg;
      st.style.color = ok ? "#14243A" : "#b3261e";
    }

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $("input,textarea", f).forEach(function (el) {
        if (el === hp) return;
        el.classList.add("touched");
        var err = el.parentNode.querySelector(".err");
        var v = el.checkValidity();
        if (err) err.textContent = v ? "" : el.validationMessage;
        if (!v) ok = false;
      });
      if (!ok) return say("Please correct the highlighted fields.", false);

      if (hp.value)
        return say("Thank you. Your requirement has been submitted.", true);

      if (!cfg.formEndpoint)
        return say(
          "Online submission is temporarily unavailable. Please try again later.",
          false,
        );

      var data = new FormData(f);
      data.append("page", location.pathname + location.search);
      data.append("_subject", "CCSL procurement inquiry");
      if (btn) btn.disabled = true;
      say("Sending...", true);

      fetch(cfg.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          f.reset();
          $("input,textarea", f).forEach(function (el) {
            el.classList.remove("touched");
          });
          say("Thank you. Your requirement has been submitted.", true);
        })
        .catch(function () {
          say(
            "We could not send your requirement. Please try again later.",
            false,
          );
        })
        .then(function () {
          if (btn) btn.disabled = false;
        });
    });
  });
});