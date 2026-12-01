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
      l.rel = "stylesheet"; l.href = "/css/christmas.css?v=3"; l.setAttribute("data-xmas", "1");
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
