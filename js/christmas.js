/* ============================================================
   COWBOY SYSTEMS — CHRISTMAS 2026 · "The Season of Hope"
   Reversible seasonal layer. Remove by deleting the christmas.js
   <script> tags (it loads its own stylesheet) and the .xmas-hope
   section in index.html.

   Deliberately light: three pre-drawn snow tiles the compositor slides (no JS per frame),
   ONE SVG strand of lights, no filters, no blocking splash.
   Honours prefers-reduced-motion.
   ============================================================ */
(function () {
  "use strict";
  try {
    if (!document.querySelector("link[data-xmas]")) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "/css/christmas.css?v=9"; l.setAttribute("data-xmas", "1");
      document.head.appendChild(l);
    }
  } catch (e) {}

  try {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var VERSES = [
      ["For unto you is born this day in the city of David a Saviour, which is Christ the Lord.", "Luke 2:11"],
      ["For God so loved the world, that he gave his only begotten Son.", "John 3:16"],
      ["For unto us a child is born, unto us a son is given… and his name shall be called Wonderful, Counsellor, The Prince of Peace.", "Isaiah 9:6"],
      ["Glory to God in the highest, and on earth peace, good will toward men.", "Luke 2:14"],
      ["And they shall call his name Emmanuel, which being interpreted is, God with us.", "Matthew 1:23"],
      ["The people that walked in darkness have seen a great light.", "Isaiah 9:2"]
    ];

    /* ---------- string lights: one SVG, rebuilt on resize ---------- */
    function lights(body) {
      if (document.querySelector(".xm-lights")) return;
      var host = document.createElement("div");
      host.className = "xm-lights"; host.setAttribute("aria-hidden", "true");
      body.appendChild(host);
      var COLORS = ["#FFE9B0", "#F7D58A", "#FFF4DC", "#F2C766"];
      function draw() {
        var w = window.innerWidth, n = Math.max(6, Math.round(w / 64)), step = w / n, y0 = 2, sag = 11;
        var d = "M-10 " + y0, bulbs = "";
        for (var i = 0; i < n; i++) {
          var x0 = i * step, x1 = x0 + step, mid = x0 + step / 2;
          d += " L" + x0.toFixed(1) + " " + y0 + " Q" + mid.toFixed(1) + " " + (y0 + sag * 2) + " " + x1.toFixed(1) + " " + y0;
          var by = y0 + sag, c = COLORS[i % COLORS.length];
          bulbs += '<g class="g g' + (i % 3) + '"><circle cx="' + mid.toFixed(1) + '" cy="' + (by + 9) + '" r="11" fill="url(#xmg)"/></g>' +
                   '<line x1="' + mid.toFixed(1) + '" y1="' + by + '" x2="' + mid.toFixed(1) + '" y2="' + (by + 4) + '" stroke="#4a3a1c" stroke-width="2"/>' +
                   '<ellipse cx="' + mid.toFixed(1) + '" cy="' + (by + 9) + '" rx="2.8" ry="4.4" fill="' + c + '"/>';
        }
        d += " L" + (w + 10) + " " + y0;
        host.innerHTML = '<svg width="' + w + '" height="36" viewBox="0 0 ' + w + ' 36">' +
          '<defs><radialGradient id="xmg"><stop offset="0" stop-color="#FFE2A0" stop-opacity=".8"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient></defs>' +
          '<path d="' + d + '" fill="none" stroke="rgba(52,40,18,.55)" stroke-width="1.4"/>' + bulbs + '</svg>';
      }
      draw();
      var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(draw, 200); }, { passive: true });
    }

    /* ---------- snow: three pre-drawn tiles that the compositor slides down.
       Zero JavaScript per frame and nothing repainted: it only moves layers. ---------- */
    function snow(body) {
      if (document.querySelector(".xm-snow")) return;
      function tile(size, count, r0, r1, alpha) {
        var c = document.createElement("canvas"); c.width = c.height = size;
        var g = c.getContext("2d"); if (!g) return "";
        for (var i = 0; i < count; i++) {
          var x = Math.random() * size, y = Math.random() * size, r = r0 + Math.random() * (r1 - r0);
          for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) {   // wrap so the tile seams are invisible
            var cx = x + ox * size, cy = y + oy * size;
            if (cx < -r || cx > size + r || cy < -r || cy > size + r) continue;
            var grd = g.createRadialGradient(cx, cy, 0, cx, cy, r);
            grd.addColorStop(0, "rgba(255,255,255," + alpha + ")");
            grd.addColorStop(.5, "rgba(255,255,255," + (alpha * .5) + ")");
            grd.addColorStop(1, "rgba(255,255,255,0)");
            g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, r, 0, 6.2832); g.fill();
          }
        }
        return c.toDataURL("image/png");
      }
      var small = window.innerWidth < 600;
      var LAYERS = [
        { s: 480, n: small ? 14 : 26, r0: 1.2, r1: 2.3, a: .55, k: "a" },
        { s: 640, n: small ? 9 : 18,  r0: 2.0, r1: 3.4, a: .70, k: "b" },
        { s: 880, n: small ? 0 : 9,   r0: 3.4, r1: 5.6, a: .85, k: "c" }
      ];
      var wrap = document.createElement("div"); wrap.className = "xm-snow"; wrap.setAttribute("aria-hidden", "true");
      LAYERS.forEach(function (l) {
        if (!l.n) return;
        var e = document.createElement("div"); e.className = "xm-snowl xm-snow-" + l.k;
        e.style.backgroundImage = "url(" + tile(l.s, l.n, l.r0, l.r1, l.a) + ")";
        e.style.backgroundSize = l.s + "px " + l.s + "px";
        e.style.top = (-l.s) + "px"; e.style.left = (-l.s) + "px"; e.style.right = (-l.s) + "px";
        wrap.appendChild(e);
      });
      body.appendChild(wrap);
    }

    function start() {
      var body = document.body; if (!body) return;

      /* ---------- section dividers (page breaks) ---------- */
      if (!document.querySelector(".xmas-divider")) {
        var STARMK = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="xdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBEFC9"/><stop offset="1" stop-color="#C9A24D"/></linearGradient></defs><path d="M12 1 L13.4 10.6 L12 12 L10.6 10.6 Z M23 12 L13.4 13.4 L12 12 Z M23 12 L13.4 10.6 L12 12 Z M12 23 L13.4 13.4 L12 12 Z M12 23 L10.6 13.4 L12 12 Z M1 12 L10.6 10.6 L12 12 Z M1 12 L10.6 13.4 L12 12 Z M12 1 L10.6 10.6 L12 12 Z" fill="url(#xdg)"/></svg>';
        var blocks = Array.prototype.slice.call(document.querySelectorAll("body > section, body > footer"));
        for (var bi = 1; bi < blocks.length; bi++) {
          var el = blocks[bi], prev = el.previousElementSibling;
          if (prev && prev.classList && prev.classList.contains("xmas-divider")) continue;
          var dv = document.createElement("div"); dv.className = "xmas-divider"; dv.setAttribute("aria-hidden", "true");
          dv.innerHTML = '<span class="ln"></span>' + STARMK + '<span class="ln"></span>';
          el.parentNode.insertBefore(dv, el);
        }
      }

      lights(body);

      /* ---------- greeting: once per visit, clears itself ---------- */
      var dismissed = false;
      try { dismissed = localStorage.getItem("xm_greet_closed") === "1" || sessionStorage.getItem("xm_greet_seen") === "1"; } catch (e) {}
      if (!dismissed && !document.querySelector(".xm-greet")) {
        try { sessionStorage.setItem("xm_greet_seen", "1"); } catch (e) {}
        var g = document.createElement("div");
        g.className = "xm-greet";
        g.innerHTML = '<span><b>Merry Christmas</b> from all of us at Cowboy Systems</span>' +
          '<span class="x" role="button" aria-label="Dismiss">&times;</span>';
        body.appendChild(g);
        setTimeout(function () { g.classList.add("in"); }, 900);
        setTimeout(function () { g.classList.remove("in"); setTimeout(function () { g.remove(); }, 500); }, 8000);
        g.querySelector(".x").addEventListener("click", function () {
          g.classList.remove("in");
          try { localStorage.setItem("xm_greet_closed", "1"); } catch (e) {}
          setTimeout(function () { g.remove(); }, 500);
        });
      }

      /* ---------- footer blessing + star -> scripture ---------- */
      var foot = document.querySelector("footer");
      if (foot && !foot.querySelector(".xmas-foot")) {
        var fx = document.createElement("div");
        fx.className = "xmas-foot";
        fx.innerHTML =
          '<span class="star" role="button" tabindex="0" aria-label="A verse for the season" title="A verse for the season">✦</span>' +
          '<p><b>Wishing you a Christmas filled with hope.</b> May this season bring peace, joy and renewed purpose to you, your family, and everyone you serve.' +
          '<span class="xmas-verse" hidden style="display:block;margin-top:10px;font-style:italic;color:#F7EFDD"></span></p>';
        var anchor = foot.querySelector(".fbot");
        if (anchor) foot.insertBefore(fx, anchor); else foot.appendChild(fx);
        var star = fx.querySelector(".star"), vEl = fx.querySelector(".xmas-verse"), vi = -1;
        var reveal = function () {
          vi = (vi + 1) % VERSES.length;
          vEl.innerHTML = "“" + VERSES[vi][0] + "” <b style=\"font-style:normal;color:#C9A24D\">— " + VERSES[vi][1] + "</b>";
          vEl.hidden = false;
        };
        star.addEventListener("click", reveal);
        star.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(); } });
      }

      /* ---------- Christmas favicon ---------- */
      try {
        var ic = document.querySelector('link[rel~="icon"]');
        if (ic) { ic.setAttribute("href", "/christmas-favicon.svg?v=1"); ic.setAttribute("type", "image/svg+xml"); }
      } catch (e) {}

      snow(body);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  } catch (e) { /* seasonal flourish only: never break the page */ }
})();
