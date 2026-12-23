
document.addEventListener("DOMContentLoaded", function () {
  var $ = function (s, c) {
    return Array.prototype.slice.call((c || document).querySelectorAll(s));
  };

  var cfg = window.CCSL || {};

  /* ---------- Navigation ---------- */

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("nav");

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

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setNavOpen(false);
      }
    });
  }

  function closeAll(except) {
    $(".nav-item").forEach(function (item) {
      var button = item.querySelector(".nav-btn");

      if (item !== except) {
        item.classList.remove("open");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }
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
    var button = item.querySelector(".nav-btn");

    if (!button) return;

    item.addEventListener("mouseenter", function () {
      if (!isDesktopHover()) return;

      closeAll(item);
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    });

    item.addEventListener("mouseleave", function () {
      if (!isDesktopHover()) return;

      item.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });

    button.addEventListener("click", function (e) {
      e.stopPropagation();

      var open = isDesktopHover()
        ? true
        : !item.classList.contains("open");

      closeAll(item);
      item.classList.toggle("open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        item.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });
  });

  document.addEventListener("click", function () {
    closeAll();
    setNavOpen(false);
  });

  /* ---------- Accordion ---------- */

  $(".acc").forEach(function (acc, n) {
    var button = acc.querySelector("button");
    var panel = acc.querySelector(".panel");

    if (!button || !panel) return;

    panel.id = panel.id || "acc-panel-" + n;
    button.setAttribute("aria-controls", panel.id);

    panel.hidden = button.getAttribute("aria-expanded") !== "true";

    button.addEventListener("click", function () {
      var open = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", open ? "false" : "true");
      panel.hidden = open;
    });
  });

  /* ---------- Tabs ---------- */

  $(".tabs").forEach(function (container, n) {
    var tabs = $("[role=tab]", container);
    var panels = $("[role=tabpanel]", container);

    tabs.forEach(function (tab, j) {
      if (!panels[j]) return;

      panels[j].id = panels[j].id || "tabpanel-" + n + "-" + j;
      tab.id = tab.id || "tab-" + n + "-" + j;

      tab.setAttribute("aria-controls", panels[j].id);
      panels[j].setAttribute("aria-labelledby", tab.id);
    });

    function selectTab(index) {
      tabs.forEach(function (tab, j) {
        tab.setAttribute("aria-selected", index === j ? "true" : "false");
        tab.tabIndex = index === j ? 0 : -1;

        if (panels[j]) {
          panels[j].hidden = index !== j;
        }
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectTab(index);
      });

      tab.addEventListener("keydown", function (e) {
        var next = -1;

        if (e.key === "ArrowRight") {
          next = (index + 1) % tabs.length;
        } else if (e.key === "ArrowLeft") {
          next = (index + tabs.length - 1) % tabs.length;
        }

        if (next > -1) {
          selectTab(next);
          tabs[next].focus();
        }
      });
    });

    selectTab(0);
  });

  /* ---------- Hero image slider: Static ---------- */

  $(".hero2-img.slider").forEach(function (slider) {
    var slides = $(".slide", slider);

    if (!slides.length) return;

    slides.forEach(function (slide, index) {
      slide.classList.remove("is-active", "is-prev");

      if (index === 0) {
        slide.classList.add("is-active");
      }
    });
  });

  /* ---------- Inquiry forms ---------- */

  $("form[data-inquiry]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var button = form.querySelector('button[type="submit"]');

    var honeypot = document.createElement("input");

    honeypot.type = "text";
    honeypot.name = "website";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");

    honeypot.style.cssText =
      "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";

    form.appendChild(honeypot);

    function say(message, success) {
      if (!status) return;

      status.textContent = message;
      status.style.color = success ? "#14243A" : "#b3261e";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var valid = true;

      $("input, textarea", form).forEach(function (field) {
        if (field === honeypot) return;

        field.classList.add("touched");

        var error = field.parentNode.querySelector(".err");
        var fieldValid = field.checkValidity();

        if (error) {
          error.textContent = fieldValid
            ? ""
            : field.validationMessage;
        }

        if (!fieldValid) {
          valid = false;
        }
      });

      if (!valid) {
        say("Please correct the highlighted fields.", false);
        return;
      }

      if (honeypot.value) {
        say("Thank you. Your requirement has been submitted.", true);
        return;
      }

      if (!cfg.formEndpoint) {
        say(
          "Online submission is temporarily unavailable. Please try again later.",
          false
        );
        return;
      }

      var data = new FormData(form);

      data.append("page", location.pathname + location.search);
      data.append("_subject", "CCSL procurement inquiry");

      if (button) button.disabled = true;

      say("Sending...", true);

      fetch(cfg.formEndpoint, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json"
        }
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }

          form.reset();

          $("input, textarea", form).forEach(function (field) {
            field.classList.remove("touched");

            var error = field.parentNode.querySelector(".err");
            if (error) error.textContent = "";
          });

          say("Thank you. Your requirement has been submitted.", true);
        })
        .catch(function () {
          say(
            "We could not send your requirement. Please try again later.",
            false
          );
        })
        .then(function () {
          if (button) button.disabled = false;
        });
    });
  });
});
