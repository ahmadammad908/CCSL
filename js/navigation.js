// (function () {
//   var root = document.documentElement.dataset.root || "";

//   /* ---------- Header layout fix (6 menus + CTA ek line mein) ---------- */
//   var st = document.createElement("style");
//   st.id = "ccsl-header-fix";
//   st.textContent =
//     ".nav-btn,.header-cta{white-space:nowrap}" +
//     ".header-cta{flex:none}" +
//     ".dropdown{width:max-content;max-width:min(360px,90vw)}" +
//     "@media (min-width:1001px){" +
//     ".site-header .wrap{flex-wrap:nowrap}" +
//     ".nav-list{gap:0;left:0;flex-wrap:nowrap}" +
//     ".nav-btn{padding:8px 9px;font-size:.93rem}" +
//     ".nav-btn::after{margin-left:4px}" +
//     ".header-cta{padding:11px 16px;font-size:.9rem}" +
//     ".nav-item:nth-last-child(-n+2) .dropdown{left:auto;right:0}" +
//     "}" +
//     "@media (min-width:1001px) and (max-width:1239px){" +
//     ".logo img{height:72px}" +
//     ".nav-btn{padding:8px 6px;font-size:.85rem;letter-spacing:.01em}" +
//     ".nav-btn::after{margin-left:3px}" +
//     ".header-cta{padding:10px 12px;font-size:.82rem}" +
//     "}";
//   document.head.appendChild(st);

//   /* ================= CONFIG (sirf yahan badlein) ================= */
//   window.CCSL = {
//     mailbox: "", // e.g. "PMB 123". Khali ho to mailing address kahin publish nahi hota.
//     formEndpoint: "", // Formspree / Web3Forms ka URL. Khali ho to form kuch nahi bhejta.
//     showAllNav: true, // true = PDF ke sab menu items sab ko nazar aayen. false = sirf published pages.
//   };

//   /* ================= PAGE REGISTRY =================
//      [label, link, published]
//      published=false => header aur footer se khud chhup jata hai (koi dead link nahi).
//      Page approve hone par sirf false ko true kar dein. */
//   var GROUPS = [
//     ["Solutions", [
//       ["Enterprise AI Infrastructure", "pages/enterprise-ai-infrastructure.html", false],
//       ["Turnkey GPU Clusters", "pages/turnkey-gpu-clusters.html", true],
//       ["GPU Servers", "pages/gpu-servers.html", false],
//       ["Rack-Scale AI Infrastructure", "pages/rack-scale-ai-infrastructure.html", false],
//       ["NVIDIA Rubin", "pages/nvidia-rubin.html", false],
//       ["NVIDIA Blackwell", "pages/nvidia-blackwell.html", false],
//       ["NVIDIA Hopper", "pages/nvidia-hopper.html", false],
//     ]],
//     ["Services", [
//       ["Enterprise Infrastructure Procurement", "pages/enterprise-infrastructure-procurement.html", false],
//       ["GPU Cluster Procurement and Coordination", "pages/gpu-cluster-procurement.html", false],
//       ["Managed GPU Infrastructure", "pages/managed-gpu-infrastructure.html", false],
//       ["Service Levels and Support", "pages/service-levels-support.html", false],
//       ["Customer Onboarding", "pages/customer-onboarding.html", false],
//       ["Project Assessment", "pages/project-assessment.html", false],
//     ]],
//     ["Industries", [
//       ["GPU Cloud Providers", "pages/gpu-cloud-providers.html", false],
//       ["Data Center Operators", "pages/data-center-operators.html", false],
//       ["Financial Services", "pages/financial-services.html", false],
//       ["Private Equity", "pages/private-equity.html", false],
//       ["Higher Education and Research", "pages/higher-education-research.html", false],
//       ["AI Startups", "pages/ai-startups.html", false],
//       ["Healthcare and Life Sciences", "pages/healthcare-life-sciences.html", false],
//       ["Enterprise AI", "pages/enterprise-ai.html", false],
//     ]],
//     ["Systems & Components", [
//       ["HGX B300 Systems", "pages/hgx-b300.html", true],
//       ["HGX B200 Systems", "pages/hgx-b200.html", false],
//       ["HGX H200 Systems", "pages/hgx-h200.html", false],
//       ["HGX H100 Systems", "pages/hgx-h100.html", false],
//       ["GB300 Rack-Scale Systems", "pages/gb300.html", false],
//       ["Enterprise GPU Accelerators", "pages/gpu-accelerators.html", false],
//       ["Networking", "pages/networking.html", false],
//       ["Storage", "pages/storage.html", false],
//       ["Associated Server Components", "pages/server-components.html", false],
//     ]],
//     ["Company", [
//       ["About Us", "pages/about.html", false],
//       ["Why CCSL", "pages/why-ccsl.html", false],
//       ["Our Team", "pages/team.html", false],
//       ["Commercial Partnerships", "pages/partnerships.html", false],
//       ["Procurement and Compliance", "pages/procurement-compliance.html", false],
//       ["News", "pages/news.html", false],
//       ["Careers", "pages/careers.html", false],
//       ["Contact Us", "pages/contact.html", true],
//     ]],
//     ["Resources", [
//       ["Technical Documentation", "pages/technical-documentation.html", false],
//       ["Datasheets", "pages/datasheets.html", false],
//       ["Industry Reports", "pages/industry-reports.html", false],
//       ["Blog", "pages/blog.html", false],
//       ["Case Studies", "pages/case-studies.html", false],
//       ["Events", "pages/events.html", false],
//       ["Community", "pages/community.html", false],
//     ]],
//   ];
//   var POLICIES = [
//     ["Privacy Policy", "pages/privacy.html", false],
//     ["Terms of Use", "pages/terms.html", false],
//   ];

//   /* Preview mode: URL ke aakhir mein ?preview=1 lagayen to poora planned menu nazar aata hai.
//      Unpublished items "(draft)" likhe hote hain aur click nahi hote. Aam visitors ko sirf published nazar aata hai. */
//   var PREVIEW = false;
//   try {
//     if (/[?&]preview=1/.test(location.search)) sessionStorage.setItem("ccslPreview", "1");
//     if (/[?&]preview=0/.test(location.search)) sessionStorage.removeItem("ccslPreview");
//     PREVIEW = sessionStorage.getItem("ccslPreview") === "1";
//   } catch (e) {}

//   var SHOWALL = PREVIEW || !!window.CCSL.showAllNav;
//   function pub(list) {
//     return PREVIEW ? list : list.filter(function (l) { return l[2]; });
//   }
//   var live = GROUPS.map(function (g) { return [g[0], SHOWALL ? g[1] : pub(g[1])]; })
//     .filter(function (g) { return g[1].length; });
//   function link(l) {
//     var tag = l[2] || !PREVIEW ? "" : ' <small style="opacity:.6">(draft)</small>';
//     return '<a href="' + root + l[1] + '">' + l[0] + tag + "</a>";
//   }

//   // Published page par draft banner aur noindex khud hat jate hain
//   var here = location.pathname.replace(/^.*\/pages\//, "pages/");
//   GROUPS.concat([["", POLICIES]]).forEach(function (g) {
//     g[1].forEach(function (l) {
//       if (l[2] && here.slice(-l[1].length) === l[1]) {
//         ["draft-note", "draft-robots"].forEach(function (id) {
//           var el = document.getElementById(id);
//           if (el) el.remove();
//         });
//       }
//     });
//   });

//   /* ---------- Header ---------- */
//   var menu = live.map(function (g, i) {
//     return '<li class="nav-item"><button class="nav-btn" aria-expanded="false" aria-controls="dd' + i + '">' + g[0] +
//       '</button><ul class="dropdown" id="dd' + i + '">' +
//       g[1].map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul></li>";
//   }).join("");
//   var h = document.getElementById("site-header");
//   if (h)
//     h.outerHTML =
//       '<header class="site-header"><div class="wrap"><a class="logo" href="' + root + 'index.html"><img src="' + root +
//       'images/branding/logo.png" alt="Central Computers Sub LLC (CCSL)" height="44"></a>' +
//       '<button class="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="Toggle menu"><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
//       '<nav class="nav" id="nav" aria-label="Primary"><ul class="nav-list">' + menu + "</ul></nav>" +
//       '<a class="btn header-cta" href="' + root + 'index.html#quote">Procurement Inquiry</a></div></header>';

//   /* ---------- Footer: koi street address nahi ---------- */
//   var cols = live.map(function (g) {
//     return "<div><h4>" + g[0] + "</h4><ul>" +
//       g[1].map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul></div>";
//   }).join("");
//   var pol = pub(POLICIES).map(link).join(" &middot; ");
//   var f = document.getElementById("site-footer");
//   if (f)
//     f.outerHTML =
//       '<footer class="site-footer"><div class="wrap"><div class="grid"><div>' +
//       '<img class="footer-logo" src="' + root + 'images/branding/logo.png" alt="Central Computers Sub LLC (CCSL)" height="44">' +
//       "<h4>Central Computers Sub LLC</h4><p>Enterprise AI Infrastructure &amp; HPC Procurement<br>A Delaware Limited Liability Company | United States</p></div>" +
//       cols + '</div><p class="legal">&copy; ' + new Date().getFullYear() + " Central Computers Sub LLC." +
//       (pol ? " " + pol : "") + "</p></div></footer>";

//   // logo.png na mile to text mark
//   Array.prototype.forEach.call(document.querySelectorAll(".logo img,.footer-logo"), function (img) {
//     img.addEventListener("error", function () {
//       var t = document.createElement("span");
//       t.className = "logo-mark";
//       t.textContent = "CC";
//       if (img.parentNode) img.parentNode.replaceChild(t, img);
//     });
//   });
// })();




(function(){
  var root=document.documentElement.dataset.root||'';
  var NAV=[
    ['Solutions',[['Turnkey GPU Clusters','pages/turnkey-gpu-clusters.html']]],
    ['Systems & Components',[['HGX B300 Systems','pages/hgx-b300.html']]],
    ['Company',[['Contact Us','index.html#contact']]]
  ];
  var menu=NAV.map(function(g,i){return '<li class="nav-item"><button class="nav-btn" aria-expanded="false" aria-controls="dd'+i+'">'+g[0]+'</button><ul class="dropdown" id="dd'+i+'">'+g[1].map(function(l){return '<li><a href="'+root+l[1]+'">'+l[0]+'</a></li>'}).join('')+'</ul></li>'}).join('');
  var h=document.getElementById('site-header');
  if(h)h.outerHTML='<header class="site-header"><div class="wrap"><a class="logo" href="'+root+'index.html"><img src="'+root+'images/branding/logo.png" alt="Central Computers Sub LLC (CCSL)" height="44"></a><button class="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="Toggle menu"><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button><nav class="nav" id="nav" aria-label="Primary"><ul class="nav-list">'+menu+'</ul></nav><a class="btn header-cta" href="'+root+'index.html#quote">Procurement Inquiry</a></div></header>';
  var f=document.getElementById('site-footer');
  if(f)f.outerHTML='<footer class="site-footer"><div class="wrap"><div class="grid"><div><img class="footer-logo" src="'+root+'images/branding/logo.png" alt="Central Computers Sub LLC (CCSL)" height="44"><h4>Central Computers Sub LLC</h4><p>Enterprise AI Infrastructure &amp; HPC Procurement. Delaware, United States.</p></div><div><h4>Solutions</h4><ul><li><a href="'+root+'pages/turnkey-gpu-clusters.html">Turnkey GPU Clusters</a></li><li><a href="'+root+'pages/hgx-b300.html">HGX B300 Systems</a></li></ul></div><div><h4>Company</h4><ul><li><a href="'+root+'index.html#about">About CCSL</a></li><li><a href="'+root+'index.html#quote">Request a Quotation</a></li></ul></div><div id="contact"><h4>Commercial correspondence</h4><address style="font-style:normal">Central Computers Sub LLC<br>19744 Beach Blvd<br>Huntington Beach, CA 92648<br>United States<br><span class="tag">Mailbox designation pending from client</span></address></div></div><p class="legal">&copy; Central Computers Sub LLC. Registered in Delaware. Mailing address only; not a customer-facing facility.</p></div></footer><button id="top" aria-label="Back to top">Top</button>';
  // If logo.png is missing, fall back to a text mark so the header never breaks.
  Array.prototype.forEach.call(document.querySelectorAll('.logo img,.footer-logo'),function(img){
    img.addEventListener('error',function(){
      var t=document.createElement('span');t.className='logo-mark';t.textContent='CC';
      if(img.parentNode)img.parentNode.replaceChild(t,img);
    });
  });
})();
