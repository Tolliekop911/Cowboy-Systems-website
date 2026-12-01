/* ============================================================
   COWBOY SYSTEMS — CHRISTMAS MODE  (seasonal; delete this file
   + the <script src="/js/christmas.js"> tags to remove)
   Soft falling snow + a Merry Christmas greeting bar.
   ============================================================ */
(function () {
  "use strict";
  try {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function start() {
      var body = document.body; if (!body) return;

      /* ---------- styles ---------- */
      var st = document.createElement("style");
      st.textContent =
        ".xm-snow{position:fixed;top:-12px;pointer-events:none;z-index:70;border-radius:50%;background:#fff;will-change:transform}" +
        ".xm-glyph{position:fixed;top:-20px;pointer-events:none;z-index:70;color:#fff;line-height:1;will-change:transform;" +
        "text-shadow:0 1px 4px rgba(120,160,200,.5)}" +
        ".xm-greet{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:90;display:flex;align-items:center;gap:12px;" +
        "padding:12px 16px 12px 20px;border-radius:100px;color:#fff;font-family:'Satoshi',system-ui,sans-serif;font-weight:600;font-size:14.5px;letter-spacing:.2px;" +
        "background:linear-gradient(100deg,#0b3d2e,#15664a 52%,#1f7d5c);" +
        "box-shadow:0 14px 34px -12px rgba(8,40,28,.6),inset 0 1px 0 rgba(255,255,255,.18),0 0 0 1px rgba(201,162,77,.35);" +
        "opacity:0;transition:opacity .5s;max-width:calc(100vw - 32px)}" +
        ".xm-greet.in{opacity:1}" +
        ".xm-greet b{font-weight:800;color:#f3e3bd}" +
        ".xm-greet .x{cursor:pointer;margin-left:4px;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;" +
        "background:rgba(255,255,255,.18);color:#fff;font-size:15px;line-height:1;flex:none}" +
        ".xm-greet .x:hover{background:rgba(255,255,255,.34)}" +
        "@keyframes xm-tw{0%,100%{opacity:.55}50%{opacity:1}}" +
        "@media(max-width:600px){.xm-greet{font-size:13px;bottom:14px;padding:10px 12px 10px 16px}}" +
        "@media print{.xm-snow,.xm-glyph,.xm-greet{display:none}}";
      document.head.appendChild(st);

      /* ---------- greeting bar ---------- */
      var dismissed = false;
      try { dismissed = localStorage.getItem("xm_greet_closed") === "1"; } catch (e) {}
      if (!dismissed) {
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

      /* ---------- snow ---------- */
      var VW = window.innerWidth, VH = window.innerHeight;
      var N = VW < 600 ? 26 : 55;
      var GLYPHS = ["❄", "❅", "❆"]; // ❄ ❅ ❆
      var flakes = [];
      for (var i = 0; i < N; i++) {
        var glyph = Math.random() < 0.28; // ~1 in 4 is a detailed snowflake
        var el = document.createElement("div");
        var f = {
          el: el,
          x: Math.random() * VW,
          y: reduce ? Math.random() * VH : -Math.random() * VH,
          vy: 0.35 + Math.random() * 0.95,
          sway: 12 + Math.random() * 40,
          ph: Math.random() * 6.28,
          sp: 0.004 + Math.random() * 0.012,
          rot: Math.random() * 360,
          vr: (Math.random() - 0.5) * 0.6
        };
        if (glyph) {
          el.className = "xm-glyph";
          el.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          el.style.fontSize = (9 + Math.random() * 12) + "px";
          el.style.opacity = (0.55 + Math.random() * 0.4).toFixed(2);
        } else {
          el.className = "xm-snow";
          var d = 2 + Math.random() * 5;
          el.style.width = el.style.height = d + "px";
          el.style.opacity = (0.5 + Math.random() * 0.45).toFixed(2);
          if (Math.random() < 0.5) { el.style.animation = "xm-tw " + (2 + Math.random() * 2.5).toFixed(2) + "s ease-in-out infinite"; }
          if (d < 3.5) el.style.filter = "blur(.4px)";
        }
        f.glyph = glyph;
        flakes.push(f); body.appendChild(el);
      }

      function place(f) {
        var x = f.x + Math.sin(f.ph) * f.sway;
        f.el.style.transform = f.glyph
          ? "translate(" + x + "px," + f.y + "px) rotate(" + f.rot + "deg)"
          : "translate(" + x + "px," + f.y + "px)";
      }

      if (reduce) { for (var k = 0; k < flakes.length; k++) place(flakes[k]); return; }

      window.addEventListener("resize", function () { VW = window.innerWidth; VH = window.innerHeight; }, { passive: true });
      (function fall() {
        for (var j = 0; j < flakes.length; j++) {
          var f = flakes[j];
          f.ph += f.sp; f.y += f.vy; f.rot += f.vr;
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
