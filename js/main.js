document.addEventListener("DOMContentLoaded", function () {
  var $ = function (s, c) {
    return Array.prototype.slice.call((c || document).querySelectorAll(s));
  };
  var toggle = document.querySelector(".menu-toggle"),
    nav = document.getElementById("nav");
  if (toggle)
    toggle.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", o);
    });
  function closeAll(except) {
    $(".nav-item").forEach(function (i) {
      if (i !== except) {
        i.classList.remove("open");
        i.querySelector(".nav-btn").setAttribute("aria-expanded", "false");
      }
    });
  }
  // Desktop = hamburger button chhupa hua hai aur device mein mouse hover hai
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
    var closeTimer = null;
    // Hover par menu open (desktop), mouse hatne par thori der baad band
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
      // desktop par hover se already open hai, click se band na ho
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
  $(".acc button").forEach(function (b) {
    b.addEventListener("click", function () {
      var o = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", !o);
      b.nextElementSibling.hidden = o;
    });
  });
  $(".tabs").forEach(function (t) {
    var tabs = $("[role=tab]", t),
      panels = $("[role=tabpanel]", t);
    function sel(i) {
      tabs.forEach(function (x, j) {
        x.setAttribute("aria-selected", i === j);
        x.tabIndex = i === j ? 0 : -1;
        panels[j].hidden = i !== j;
      });
    }
    tabs.forEach(function (x, i) {
      x.addEventListener("click", function () {
        sel(i);
      });
      x.addEventListener("keydown", function (e) {
        var n =
          e.key === "ArrowRight"
            ? (i + 1) % tabs.length
            : e.key === "ArrowLeft"
              ? (i + tabs.length - 1) % tabs.length
              : -1;
        if (n > -1) {
          sel(n);
          tabs[n].focus();
        }
      });
    });
    sel(0);
  });
  $(".gallery").forEach(function (g) {
    var main = g.querySelector(".main-img");
    $(".thumbs button", g).forEach(function (b) {
      b.addEventListener("click", function () {
        main.textContent = b.dataset.label;
        $(".thumbs button", g).forEach(function (x) {
          x.removeAttribute("aria-current");
        });
        b.setAttribute("aria-current", "true");
      });
    });
  });

  /* ---------- Hero image slider ----------
     JS-driven, so it keeps working even when the OS "reduce motion"
     setting is on (CSS then uses a plain fade instead of a slide). */
  $(".hero2-img.slider").forEach(function (slider) {
    var slides = $(".slide", slider);
    if (!slides.length) return;
    slides[0].classList.add("is-active");
    if (slides.length < 2) return;
    // sab images pehle se load + decode karo, taake change karte waqt delay na ho
    slides.forEach(function (img) {
      img.loading = "eager";
      img.decoding = "async";
      if (img.decode) img.decode().catch(function () {});
    });
    var INTERVAL = 2500; // ms per image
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

  var top = document.getElementById("top");
  if (top) {
    window.addEventListener("scroll", function () {
      top.style.display = window.scrollY > 600 ? "block" : "none";
    });
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
    });
  }
  $("form[data-inquiry]").forEach(function (f) {
    var st = f.querySelector(".form-status");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $("input,textarea", f).forEach(function (el) {
        el.classList.add("touched");
        var err = el.parentNode.querySelector(".err");
        var v = el.checkValidity();
        if (err) err.textContent = v ? "" : el.validationMessage;
        if (!v) ok = false;
      });
      if (!ok) {
        st.textContent = "Please correct the highlighted fields.";
        st.style.color = "#b3261e";
        return;
      }
      st.style.color = "#14243A";
      st.textContent =
        "Validation passed. Submission is not connected: an approved backend or form service must be configured before this form sends anything.";
    });
  });
});