(function(){
  var root = document.documentElement.dataset.root || '';
  var NAV = [
    ['Solutions', [
      ['Turnkey GPU Clusters', 'pages/turnkey-gpu-clusters.html']
    ]],
    ['Systems & Components', [
      ['HGX B300 Systems', 'pages/catalog.html#b300'],
      // ['HGX B200 Systems', 'pages/catalog.html#b200'],
      // ['HGX H200 Systems', 'pages/catalog.html#h200'],
      // ['HGX H100 Systems', 'pages/catalog.html#h100'],
      // ['GB300 Rack-Scale Systems', 'pages/catalog.html#cluster'],
      // ['Enterprise GPU Accelerators', 'pages/catalog.html#gpu'],
      // ['Networking', 'pages/catalog.html#networking'],
      // ['Storage', 'pages/catalog.html#storage'],
      // ['Associated Server Components', 'pages/catalog.html#components']
    ]],
    ['Company', [
      ['Contact Us', 'index.html#contact']
    ]]
  ];

  var menu = NAV.map(function(g, i) {
    return '<li class="nav-item"><button class="nav-btn" aria-expanded="false" aria-controls="dd' + i + '">' + g[0] +
      '</button><ul class="dropdown" id="dd' + i + '">' +
      g[1].map(function(l) {
        return '<li><a href="' + root + l[1] + '">' + l[0] + '</a></li>';
      }).join('') + '</ul></li>';
  }).join('');

  var h = document.getElementById('site-header');
  if (h) {
    h.outerHTML = '<header class="site-header"><div class="wrap">' +
      '<a class="logo" href="' + root + 'index.html"><img src="' + root + 'images/branding/logo.webp" alt="Central Computers Sub LLC (CCSL)" height="44"></a>' +
      '<button class="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="Toggle menu"><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
      '<nav class="nav" id="nav" aria-label="Primary"><ul class="nav-list">' + menu + '</ul></nav>' +
      '<a class="btn header-cta" href="' + root + 'index.html#quote">Procurement Inquiry</a>' +
      '</div></header>';
  }

  var f = document.getElementById('site-footer');
  if (f) {
    f.outerHTML = '<footer class="site-footer"><div class="wrap"><div class="grid">' +
      '<div><img class="footer-logo" src="' + root + 'images/branding/logo.png" alt="Central Computers Sub LLC (CCSL)" height="44">' +
      '<h4>Central Computers Sub LLC</h4><p>Enterprise AI Infrastructure &amp; HPC Procurement. Delaware, United States.</p></div>' +
      '<div><h4>Solutions</h4><ul><li><a href="' + root + 'pages/turnkey-gpu-clusters.html">Turnkey GPU Clusters</a></li></ul></div>' +
      '<div><h4>Systems & Components</h4><ul>' +
        '<li><a href="' + root + 'pages/catalog.html#b300">HGX B300 Systems</a></li>' +
        '<li><a href="' + root + 'pages/catalog.html#h200">HGX H200 Systems</a></li>' +
      '</ul></div>' +
      '<div><h4>Company</h4><ul>' +
        '<li><a href="' + root + 'index.html#about">About CCSL</a></li>' +
        '<li><a href="' + root + 'index.html#quote">Request a Quotation</a></li>' +
      '</ul></div>' +
      '<div id="contact"><h4>Commercial correspondence</h4>' +
        '<address style="font-style:normal">Central Computers Sub LLC<br>19744 Beach Blvd<br>Huntington Beach, CA 92648<br>United States<br>' +
        '<span class="tag">Mailbox designation pending from client</span></address></div>' +
      '</div><p class="legal">&copy; Central Computers Sub LLC. Registered in Delaware. Mailing address only; not a customer-facing facility.</p></div></footer>' +
      '<button id="top" aria-label="Back to top">Top</button>';
  }

  // Logo fallback
  Array.prototype.forEach.call(document.querySelectorAll('.logo img, .footer-logo'), function(img) {
    img.addEventListener('error', function() {
      var t = document.createElement('span');
      t.className = 'logo-mark';
      t.textContent = 'CC';
      if (img.parentNode) img.parentNode.replaceChild(t, img);
    });
  });
})();