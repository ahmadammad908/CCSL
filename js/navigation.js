(function () {
  var root = document.documentElement.dataset.root || "";
  var NAV = [
    [
      "Solutions",
      [
        [
          "Enterprise AI Infrastructure.",
          "../pages/solutions/enterprise-infrastructure.html",
        ],
        ["Turnkey GPU Clusters", "pages/turnkey-gpu-clusters.html"],
        ["GPU Servers", "../pages/solutions/gpu-server.html"],
        [
          "Rack-Scale AI Infrastructure",
          "../pages/solutions/rack-scale-ai-infrastructure.html",
        ],
        [
          "NVIDIA Rubin",
          "../pages/solutions/nvidia-rubin.html",
        ],
        [
          "NVIADIA Blackwell",
          "../pages/solutions/nvidia-blackwell.html",
        ],
         [
          "NVIDIA Hopper",
          "../pages/solutions/nvidia-hopper.html",
        ],
      ],
    ],
    [
      "Systems & Components",
      [
        ["HGX B300 Systems", "../pages/hgx-b300.html"],
        ["HGX B200 Systems", "../pages/hgx-b200.html"],
        ["HGX H200 Systems", "../pages/hgx-h200.html"],
        ["HGX H100 Systems", "../pages/hgx-h100.html"],
        ["GB300 Rack-Scale Systems", "../pages/GB300-systems.html"],
        [
          "Enterprise GPU Accelerators",
          "../pages/enterprise-gpu-accelerators.html",
        ],
        ["Networking", "../pages/networking.html"],
        ["Storage", "../pages/storage.html"],
        ["Associated Server Components", "../pages/server-components.html"],
      ],
    ],
    ["Company", [["Contact Us", "index.html#contact"],["About Us", "index.html#quote"]]],
  ];

  var menu = NAV.map(function (g, i) {
    return (
      '<li class="nav-item"><button class="nav-btn" aria-expanded="false" aria-controls="dd' +
      i +
      '">' +
      g[0] +
      '</button><ul class="dropdown" id="dd' +
      i +
      '">' +
      g[1]
        .map(function (l) {
          return '<li><a href="' + root + l[1] + '">' + l[0] + "</a></li>";
        })
        .join("") +
      "</ul></li>"
    );
  }).join("");

  var h = document.getElementById("site-header");
  if (h) {
    h.outerHTML =
      '<header class="site-header"><div class="wrap">' +
      '<a class="logo" href="' +
      root +
      'index.html"><img src="' +
      root +
      'images/branding/logo.webp" alt="Central Computers Sub LLC (CCSL)" height="44"></a>' +
      '<button class="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="Toggle menu"><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
      '<nav class="nav" id="nav" aria-label="Primary"><ul class="nav-list">' +
      menu +
      "</ul></nav>" +
      '<a class="btn header-cta" href="' +
      root +
      'index.html#quote">Procurement Inquiry</a>' +
      "</div></header>";
  }

  var f = document.getElementById("site-footer");
  if (f) {
    // Generate footer columns from NAV — same links as navigation
    var footerCols = NAV.map(function (g) {
      return (
        "<div><h4>" +
        g[0] +
        "</h4><ul>" +
        g[1]
          .map(function (l) {
            return (
              '<li><a href="' + root + l[1] + '">' + l[0] + "</a></li>"
            );
          })
          .join("") +
        "</ul></div>"
      );
    }).join("");

    f.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="grid">' +
      '<div><img class="footer-logo" src="' +
      root +
      'images/branding/logo.webp" alt="Central Computers Sub LLC (CCSL)" height="44">' +
      "<h4>Central Computers Sub LLC</h4><p>Enterprise AI Infrastructure &amp; HPC Procurement. Delaware, United States.</p></div>" +
      footerCols +
      '<div id="contact"><h4>Commercial correspondence</h4>' +
      '<ul><li><a href="' +
      root +
      'index.html#quote">Submit a procurement inquiry</a></li></ul></div>' +
      '</div><p class="legal">&copy; Central Computers Sub LLC. Registered in Delaware.</p></div></footer>' +
      '<button id="top" aria-label="Back to top">Top</button>';
  }

  // Logo fallback
  Array.prototype.forEach.call(
    document.querySelectorAll(".logo img, .footer-logo"),
    function (img) {
      img.addEventListener("error", function () {
        var t = document.createElement("span");
        t.className = "logo-mark";
        t.textContent = "CC";
        if (img.parentNode) img.parentNode.replaceChild(t, img);
      });
    }
  );
})();