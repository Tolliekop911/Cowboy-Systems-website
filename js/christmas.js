/* ============================================================
   COWBOY SYSTEMS — CHRISTMAS 2026 · "The Season of Hope"
   Reversible seasonal layer. Remove by deleting the
   christmas.css <link> (self-injected) + the christmas.js
   <script> tags, and the .xmas-hope section in index.html.
   Snow · string lights · announcement · footer blessing ·
   star→scripture easter egg. Honours prefers-reduced-motion.
   ============================================================ */
(function () {
  "use strict";
  // Load the seasonal stylesheet (reversible, no per-page edits).
  try {
    if (!document.querySelector('link[data-xmas]')) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "/css/christmas.css?v=4"; l.setAttribute("data-xmas", "1");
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

    function start() {
      var body = document.body; if (!body) return;

      /* ---------- top string lights ---------- */
      if (!document.querySelector(".xm-lights")) {
        var lights = document.createElement("div");
        lights.className = "xm-lights"; lights.setAttribute("aria-hidden", "true");
        var wire = document.createElement("div"); wire.className = "wire"; lights.appendChild(wire);
        var COLORS = ["#E9CE8E", "#2f9e6e", "#c45b4e", "#F7EFDD", "#C9A24D"];
        var count = Math.min(26, Math.max(10, Math.round(window.innerWidth / 70)));
        for (var b = 0; b < count; b++) {
          var bulb = document.createElement("i");
          bulb.style.left = ((b + 0.5) / count * 100).toFixed(2) + "%";
          bulb.style.color = COLORS[b % COLORS.length];
          bulb.style.animationDelay = (-(b % 5) * 0.4) + "s";
          lights.appendChild(bulb);
        }
        body.appendChild(lights);
      }

      /* ---------- announcement / greeting ---------- */
      var dismissed = false;
      try { dismissed = localStorage.getItem("xm_greet_closed") === "1"; } catch (e) {}
      if (!dismissed && !document.querySelector(".xm-greet")) {
        var g = document.createElement("div");
        g.className = "xm-greet";
        g.innerHTML = '<span aria-hidden="true" style="font-size:17px">🎄</span>' +
          '<span><b>Merry Christmas</b> from all of us at Cowboy Systems</span>' +
          '<span class="x" role="button" aria-label="Dismiss">&times;</span>';
        body.appendChild(g);
        setTimeout(function () { g.classList.add("in"); }, 700);
        g.querySelector(".x").addEventListener("click", function () {
          g.classList.remove("in");
          try { localStorage.setItem("xm_greet_closed", "1"); } catch (e) {}
          setTimeout(function () { g.remove(); }, 500);
        });
      }

      /* ---------- footer blessing + star→scripture easter egg ---------- */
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
        function reveal() {
          vi = (vi + 1) % VERSES.length;
          vEl.innerHTML = "“" + VERSES[vi][0] + "” <b style=\"font-style:normal;color:#C9A24D\">— " + VERSES[vi][1] + "</b>";
          vEl.hidden = false;
          star.animate && star.animate([{ transform: "scale(1) rotate(0)" }, { transform: "scale(1.5) rotate(180deg)" }, { transform: "scale(1) rotate(360deg)" }], { duration: 600, easing: "ease" });
        }
        star.addEventListener("click", reveal);
        star.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(); } });
      }

      /* ---------- Christmas favicon ---------- */
      try {
        var ic = document.querySelector('link[rel~="icon"]');
        if (ic) { ic.setAttribute("href", "/christmas-favicon.svg?v=1"); ic.setAttribute("type", "image/svg+xml"); }
      } catch (e) {}

      /* ---------- flying Santa sleigh across the homepage sky ---------- */
      var isHome = location.pathname === "/" || /(^|\/)index(\.html)?$/.test(location.pathname);
      if (isHome && !reduce && !document.querySelector(".xm-sleigh")) {
        var deer = function (x, rudolph) {
          return '<g transform="translate(' + x + ',22)">' +
            '<ellipse cx="26" cy="30" rx="20" ry="8.5" fill="#101e18"/>' +
            '<path d="M44 30 Q52 26 54 16" stroke="#101e18" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<circle cx="55" cy="14" r="5.5" fill="#101e18"/>' +
            '<path d="M53 10 Q50 2 46 3 M53 10 Q49 5 44 7 M57 10 Q60 2 64 3 M57 10 Q61 5 66 7" stroke="#8a6b34" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
            '<path d="M14 36 L10 50 M24 37 L22 51 M34 37 L38 51 M44 35 L48 49" stroke="#101e18" stroke-width="3.4" stroke-linecap="round"/>' +
            '<path d="M6 30 Q0 30 2 24" stroke="#101e18" stroke-width="4" fill="none" stroke-linecap="round"/>' +
            (rudolph ? '<circle cx="60" cy="16" r="3.3" fill="#ff4d42"/><circle cx="60" cy="16" r="6.5" fill="#ff4d42" opacity=".35"/>' : '') +
            '</g>';
        };
        var SLEIGH = '<svg viewBox="0 0 360 120" width="300" height="100" aria-hidden="true">' +
          '<g stroke="#C9A24D" stroke-width="1" opacity=".5"><path d="M196 44 L150 40 M196 50 L96 46 M196 50 L46 44" fill="none"/></g>' +
          deer(10, true) + deer(78, false) + deer(140, false) +
          '<g transform="translate(196,20)">' +
          '<path d="M6 60 Q0 36 22 34 L92 34 Q104 34 104 46 Q104 58 92 62 L22 70 Q8 72 6 60 Z" fill="#17120f"/>' +
          '<path d="M100 38 Q120 34 120 52" stroke="#17120f" stroke-width="8" fill="none" stroke-linecap="round"/>' +
          '<path d="M2 70 Q0 80 14 80 L96 80 Q112 80 108 66" stroke="#C9A24D" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>' +
          '<circle cx="44" cy="24" r="12" fill="#b23a2e"/><circle cx="44" cy="10" r="6" fill="#b23a2e"/>' +
          '<path d="M38 10 L50 10 L54 2 L34 2 Z" fill="#b23a2e"/><circle cx="54" cy="2" r="3" fill="#F7EFDD"/>' +
          '<ellipse cx="44" cy="30" rx="6" ry="3" fill="#F7EFDD"/>' +
          '<path d="M70 34 Q86 20 92 36 Q94 46 78 46 Z" fill="#241a12"/>' +
          '</g>' +
          '<g fill="#E9CE8E" opacity=".9"><circle cx="150" cy="96" r="1.4"/><circle cx="120" cy="104" r="1.1"/><circle cx="90" cy="110" r="1.2"/><circle cx="60" cy="104" r="1"/></g>' +
          '</svg>';
        var sl = document.createElement("div");
        sl.className = "xm-sleigh"; sl.setAttribute("aria-hidden", "true"); sl.innerHTML = SLEIGH;
        body.appendChild(sl);
      }

      /* ---------- interactive tree · gift · countdown (festive easter egg) ---------- */
      if (!document.querySelector(".xm-treebtn")) {
        var ORN = [[70,30,"#c45b4e"],[56,50,"#E9CE8E"],[84,52,"#F7EFDD"],[50,74,"#E9CE8E"],[70,70,"#c45b4e"],[92,76,"#9ec9b0"],[42,104,"#c45b4e"],[64,100,"#F7EFDD"],[82,102,"#E9CE8E"],[100,106,"#c45b4e"]];
        var orns = ORN.map(function (o) { return '<circle class="orn" cx="' + o[0] + '" cy="' + o[1] + '" r="4" fill="' + o[2] + '"/>'; }).join("");
        var TREE = '<svg viewBox="0 0 140 180" width="100%" height="100%" aria-hidden="true">' +
          '<ellipse class="tglow" cx="70" cy="90" rx="62" ry="80" fill="#E9CE8E" opacity="0"/>' +
          '<path d="M70 8 L75 22 L70 27 L65 22 Z M70 8 L65 22 M120 20 M70 8 L75 22 M58 18 L82 18 M70 2 L70 14" fill="#FBEFC9" stroke="#C9A24D"/>' +
          '<g fill="#0e3b2e"><path d="M70 22 L98 62 L42 62 Z"/><path d="M70 46 L108 100 L32 100 Z"/><path d="M70 74 L120 142 L20 142 Z"/></g>' +
          '<g stroke="#1f7d5c" stroke-width="2" fill="none" opacity=".7"><path d="M48 58 Q70 68 92 58"/><path d="M38 96 Q70 110 102 96"/><path d="M28 138 Q70 156 112 138"/></g>' +
          '<rect x="62" y="142" width="16" height="18" fill="#5a3b24"/>' + orns +
          '<g><rect x="30" y="160" width="24" height="16" fill="#b23a2e"/><rect x="40" y="160" width="4" height="16" fill="#E9CE8E"/>' +
          '<rect x="86" y="162" width="22" height="14" fill="#15664a"/><rect x="95" y="162" width="4" height="14" fill="#E9CE8E"/></g>' +
          '</svg>';
        var GIFT = '<svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true"><rect x="12" y="26" width="40" height="30" rx="2" fill="#b23a2e"/><rect x="8" y="18" width="48" height="11" rx="2" fill="#9e2b2b"/><rect x="29" y="18" width="6" height="38" fill="#E9CE8E"/><path d="M32 18 Q22 6 18 14 Q16 20 32 18 Q42 6 46 14 Q48 20 32 18" fill="#E9CE8E"/></svg>';

        var now = new Date(), y = now.getFullYear();
        var xday = new Date(y, 11, 25); if (now > new Date(y, 11, 25, 23, 59)) xday = new Date(y + 1, 11, 25);
        var isXmas = now.getMonth() === 11 && now.getDate() === 25;
        var days = Math.ceil((xday - new Date(y, now.getMonth(), now.getDate())) / 86400000);
        var cd = isXmas ? "Merry Christmas! 🎄" : (days + (days === 1 ? " day" : " days") + " until Christmas");

        var btn = document.createElement("button");
        btn.className = "xm-treebtn"; btn.type = "button"; btn.setAttribute("aria-label", "Open the Christmas tree");
        btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2 L17 10 H14 L18 16 H14 L20 22 H4 L10 16 H6 L10 10 H7 Z" fill="#1f7d5c"/><circle cx="12" cy="2.6" r="1.6" fill="#E9CE8E"/></svg>';
        var panel = document.createElement("div");
        panel.className = "xm-tree-panel"; panel.setAttribute("hidden", "");
        panel.innerHTML =
          '<button class="xm-tree-x" type="button" aria-label="Close">&times;</button>' +
          '<div class="xm-tree">' + TREE + '</div>' +
          '<p class="xm-tree-tip">Tap the tree to light it ✨</p>' +
          '<p class="xm-countdown">' + cd + '</p>' +
          '<div class="xm-gift" role="button" tabindex="0" aria-label="Open the gift" title="Open the gift">' + GIFT + '<span class="xm-gift-msg" hidden></span></div>';
        body.appendChild(btn); body.appendChild(panel);

        btn.addEventListener("click", function () {
          var open = panel.hasAttribute("hidden");
          if (open) { panel.removeAttribute("hidden"); requestAnimationFrame(function () { panel.classList.add("in"); }); }
          else { panel.classList.remove("in"); setTimeout(function () { panel.setAttribute("hidden", ""); }, 300); }
        });
        panel.querySelector(".xm-tree-x").addEventListener("click", function () { panel.classList.remove("in"); setTimeout(function () { panel.setAttribute("hidden", ""); }, 300); });
        var tree = panel.querySelector(".xm-tree");
        tree.addEventListener("click", function () { tree.classList.toggle("lit"); });
        var gift = panel.querySelector(".xm-gift"), gmsg = panel.querySelector(".xm-gift-msg");
        var openGift = function () { gift.classList.add("opened"); gmsg.textContent = "May your season be merry and bright."; gmsg.hidden = false; };
        gift.addEventListener("click", openGift);
        gift.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGift(); } });
      }

      /* ---------- snow ---------- */
      if (document.querySelector(".xm-snow,.xm-glyph")) return; // already running
      var VW = window.innerWidth, VH = window.innerHeight;
      var N = VW < 600 ? 26 : 55;
      var GLYPHS = ["❄", "❅", "❆"];
      var flakes = [];
      for (var i = 0; i < N; i++) {
        var glyph = Math.random() < 0.28;
        var el = document.createElement("div");
        var f = { el: el, x: Math.random() * VW, y: reduce ? Math.random() * VH : -Math.random() * VH,
          vy: 0.35 + Math.random() * 0.95, sway: 12 + Math.random() * 40, ph: Math.random() * 6.28,
          sp: 0.004 + Math.random() * 0.012, rot: Math.random() * 360, vr: (Math.random() - 0.5) * 0.6 };
        if (glyph) {
          el.className = "xm-glyph"; el.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          el.style.fontSize = (9 + Math.random() * 12) + "px"; el.style.opacity = (0.55 + Math.random() * 0.4).toFixed(2);
        } else {
          el.className = "xm-snow"; var d = 2 + Math.random() * 5;
          el.style.width = el.style.height = d + "px"; el.style.opacity = (0.5 + Math.random() * 0.45).toFixed(2);
          if (Math.random() < 0.5) el.style.animation = "xm-tw " + (2 + Math.random() * 2.5).toFixed(2) + "s ease-in-out infinite";
          if (d < 3.5) el.style.filter = "blur(.4px)";
        }
        f.glyph = glyph; flakes.push(f); body.appendChild(el);
      }
      function place(f) {
        var x = f.x + Math.sin(f.ph) * f.sway;
        f.el.style.transform = f.glyph ? "translate(" + x + "px," + f.y + "px) rotate(" + f.rot + "deg)" : "translate(" + x + "px," + f.y + "px)";
      }
      if (reduce) { for (var k = 0; k < flakes.length; k++) place(flakes[k]); return; }
      window.addEventListener("resize", function () { VW = window.innerWidth; VH = window.innerHeight; }, { passive: true });
      (function fall() {
        for (var j = 0; j < flakes.length; j++) {
          var f = flakes[j]; f.ph += f.sp; f.y += f.vy; f.rot += f.vr;
          if (f.y > VH + 24) { f.y = -24 - Math.random() * 120; f.x = Math.random() * VW; }
          place(f);
        }
        requestAnimationFrame(fall);
      })();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  } catch (e) { /* seasonal flourish only — never break the page */ }
})();
