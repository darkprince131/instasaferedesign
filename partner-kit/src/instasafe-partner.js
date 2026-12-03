/* ============================================================
   InstaSafe partner page — behaviour
   Kit {{KIT_VERSION}}

   Vanilla, no dependency, no global. Everything is optional: with
   JavaScript blocked the page is still a complete, readable document
   — the index is a list of anchors, the tab panels are all present
   (the first is shown, the rest are `hidden`, and the no-JS reader
   still gets the overview panel plus every link), the comparison
   table shows the VPN column, the use-case list shows every row, and
   the FAQ is native <details>.

   Scoped per `.izp` root so two copies on one page cannot fight.
   ============================================================ */
(function () {
  "use strict";

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* ancient browser: treat as no preference */ }

  /* ---------- helpers ---------- */
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function on(el, type, fn, opts) { if (el) el.addEventListener(type, fn, opts || false); }

  /* ============================================================
     1. THE INDEX — scroll spy + the narrow-screen summary label

     Active state is a reading line, not an intersection ratio:
     "which section have I passed" is how a reader experiences it,
     and ratios flicker between a tall section and a short one.
     ============================================================ */
  function initRail(root) {
    var rail = root.querySelector(".izp-rail");
    if (!rail) return;
    var links = all(rail, ".izp-rail-list a");
    if (links.length < 2) return;
    var nowLabel = rail.querySelector(".izp-rail-sum-now");
    var disclosure = rail.querySelector(".izp-rail-d");

    var targets = links.map(function (a) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      return { link: a, el: id ? document.getElementById(id) : null };
    }).filter(function (t) { return !!t.el; });

    var frame = 0;
    var current = -1;

    /* The index ships open so a no-JS reader still sees it. Where the
       summary is on screen — the narrow layout — collapse it, and open it
       again if the column comes back (rotation, a resized window). */
    function fitDisclosure() {
      if (!disclosure) return;
      var summary = rail.querySelector(".izp-rail-sum");
      var narrow = summary && summary.offsetParent !== null;
      if (narrow && disclosure.open && !disclosure.getAttribute("data-izp-touched")) disclosure.open = false;
      if (!narrow && !disclosure.open) disclosure.open = true;
    }
    if (disclosure) {
      on(disclosure, "toggle", function () {
        var summary = rail.querySelector(".izp-rail-sum");
        if (summary && summary.offsetParent !== null) disclosure.setAttribute("data-izp-touched", "1");
      });
    }
    fitDisclosure();
    on(window, "resize", fitDisclosure);

    function read() {
      frame = 0;
      var line = 140;
      var next = 0;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].el.getBoundingClientRect().top - line <= 0) next = i;
      }
      if (next === current) return;
      current = next;
      for (var j = 0; j < targets.length; j++) {
        var isOn = j === next;
        targets[j].link.className = isOn ? "is-on" : "";
        if (isOn) targets[j].link.setAttribute("aria-current", "true");
        else targets[j].link.removeAttribute("aria-current");
      }
      if (nowLabel) nowLabel.textContent = targets[next].link.textContent;
    }

    function queue() { if (!frame) frame = window.requestAnimationFrame(read); }

    read();
    on(window, "scroll", queue, { passive: true });
    on(window, "resize", queue);

    /* tapping a heading on a phone should take you there, not leave an
       open menu covering the thing you just chose */
    links.forEach(function (a) {
      on(a, "click", function () {
        if (disclosure && disclosure.open && rail.querySelector(".izp-rail-sum").offsetParent !== null) {
          disclosure.open = false;
        }
      });
    });
  }

  /* ============================================================
     2. TABS — roving tabindex, arrow keys, Home/End
     ============================================================ */
  function initTabs(root) {
    all(root, "[data-izp-tabs]").forEach(function (wrap) {
      var tabs = all(wrap, "[role=tab]");
      if (!tabs.length) return;

      function select(idx, focus) {
        tabs.forEach(function (tab, i) {
          var on_ = i === idx;
          tab.setAttribute("aria-selected", on_ ? "true" : "false");
          tab.setAttribute("tabindex", on_ ? "0" : "-1");
          var panel = document.getElementById(tab.getAttribute("aria-controls"));
          if (panel) {
            if (on_) panel.removeAttribute("hidden");
            else panel.setAttribute("hidden", "");
          }
          if (on_ && focus) tab.focus();
        });
      }

      tabs.forEach(function (tab, i) {
        on(tab, "click", function () { select(i, false); });
        on(tab, "keydown", function (ev) {
          var k = ev.key;
          var to = -1;
          if (k === "ArrowRight" || k === "ArrowDown") to = (i + 1) % tabs.length;
          else if (k === "ArrowLeft" || k === "ArrowUp") to = (i - 1 + tabs.length) % tabs.length;
          else if (k === "Home") to = 0;
          else if (k === "End") to = tabs.length - 1;
          if (to < 0) return;
          ev.preventDefault();
          select(to, true);
        });
      });
    });
  }

  /* ============================================================
     3. THE ACCESS FLOW — one number drives the whole stage

     The component writes `data-izp-step` and nothing else; every
     visual consequence (packet position, lit gates, the gateway
     opening) is CSS keyed off that attribute. Autoplay never starts
     under reduced-motion, and any interaction stops it — a sequence
     that keeps moving while you are reading step three is hostile.
     ============================================================ */
  var FLOW_NAMES = ["Request", "Identity", "Device", "Context", "Connect"];

  function initFlow(root) {
    all(root, "[data-izp-flow]").forEach(function (flow) {
      var btns = all(flow, "[data-izp-goto]");
      if (!btns.length) return;
      var count = flow.querySelector("[data-izp-count]");
      var play = flow.querySelector("[data-izp-play]");
      var playLabel = flow.querySelector("[data-izp-play-label]");

      /* the control says what it will do next, because a triangle that
         has quietly become a pause bar is a guessing game */
      function label(playing) {
        if (playLabel) playLabel.textContent = playing ? "Pause" : "Play the sequence";
      }
      var total = btns.length;
      var step = 0;
      var timer = 0;

      function render() {
        flow.setAttribute("data-izp-step", String(step));
        btns.forEach(function (b, i) {
          if (i === step) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
        if (count) {
          count.textContent = "Step " + (step + 1) + " of " + total + " · " + (FLOW_NAMES[step] || "");
        }
      }

      function go(i) {
        step = (i + total) % total;
        render();
      }

      function stop() {
        if (timer) { window.clearInterval(timer); timer = 0; }
        if (play) play.setAttribute("aria-pressed", "false");
        label(false);
      }

      function start() {
        if (reduce || timer) return;
        if (play) play.setAttribute("aria-pressed", "true");
        label(true);
        timer = window.setInterval(function () {
          /* stop at the end rather than looping forever: the last
             frame is the point being made */
          if (step >= total - 1) { stop(); return; }
          go(step + 1);
        }, 1900);
      }

      btns.forEach(function (b, i) {
        on(b, "click", function () { stop(); go(i); });
      });
      on(flow.querySelector("[data-izp-prev]"), "click", function () { stop(); go(step - 1); });
      on(flow.querySelector("[data-izp-next]"), "click", function () { stop(); go(step + 1); });
      on(play, "click", function () {
        if (timer) { stop(); return; }
        if (step >= total - 1) go(0);
        start();
      });

      /* play once when it first comes into view, then leave it alone */
      if (!reduce && "IntersectionObserver" in window) {
        var seen = false;
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting && !seen) { seen = true; start(); io.disconnect(); }
          });
        }, { threshold: 0.45 });
        io.observe(flow);
      }

      render();
    });
  }

  /* ============================================================
     4. VPN ↔ ZERO TRUST — the same six questions, two answers
     ============================================================ */
  var SWAP = {
    vpn: {
      col: "Remote-access VPN",
      cap: "A VPN session lands on the network. Whatever that network can reach, the session can reach, which is what lateral movement means in an incident report.",
      cells: {
        exposure: "A published concentrator and its login page",
        reach: "The network, and whatever sits on it",
        device: "At connect time, if at all",
        third: "A network account, or a VDI seat to avoid one",
        audit: "Connection logs, not application sessions",
        revoke: "Account disabled; the live tunnel may survive it"
      }
    },
    zt: {
      col: "InstaSafe Zero Trust",
      cap: "A Zero Trust session reaches the one application it was authorised for. The rest of the estate never answers — there is no login page on the internet to find.",
      cells: {
        exposure: "Nothing. Assets stay dark behind a drop-all gateway",
        reach: "One application, over one tunnel, for one session",
        device: "Every request — 25 check types, plus the binding record",
        third: "Named access to the apps they need, on their own device",
        audit: "Per-session records across 202 event types, 7 SIEM formats",
        revoke: "Disabling the user cuts live sessions, not just the next login"
      }
    }
  };

  function initSwap(root) {
    all(root, "[data-izp-swap]").forEach(function (swap) {
      var btns = all(swap, "[data-izp-mode-btn]");
      var col = swap.querySelector("[data-izp-col]");
      var cap = swap.querySelector("[data-izp-cap]");
      var cells = all(swap, "[data-izp-cell]");
      if (!btns.length) return;

      function set(mode) {
        var data = SWAP[mode];
        if (!data) return;
        swap.setAttribute("data-izp-mode", mode);
        btns.forEach(function (b) {
          b.setAttribute("aria-checked", b.getAttribute("data-izp-mode-btn") === mode ? "true" : "false");
        });
        if (col) col.textContent = data.col;
        if (cap) cap.textContent = data.cap;
        cells.forEach(function (td) {
          var key = td.getAttribute("data-izp-cell");
          if (data.cells[key]) td.textContent = data.cells[key];
        });
      }

      btns.forEach(function (b, i) {
        on(b, "click", function () { set(b.getAttribute("data-izp-mode-btn")); });
        on(b, "keydown", function (ev) {
          var k = ev.key;
          if (k !== "ArrowRight" && k !== "ArrowLeft" && k !== "ArrowUp" && k !== "ArrowDown") return;
          ev.preventDefault();
          var to = (k === "ArrowRight" || k === "ArrowDown") ? (i + 1) % btns.length
                                                            : (i - 1 + btns.length) % btns.length;
          set(btns[to].getAttribute("data-izp-mode-btn"));
          btns[to].focus();
        });
      });
    });
  }

  /* ============================================================
     5. USE-CASE FILTER — rows carry their own tags
     ============================================================ */
  function initFit(root) {
    all(root, "[data-izp-fit]").forEach(function (fit) {
      var chips = all(fit, "[data-izp-tag]");
      var rows = all(fit, ".izp-fit-row");
      var none = fit.querySelector("[data-izp-fit-none]");
      var reset = fit.querySelector("[data-izp-tag-reset]");
      if (!chips.length || !rows.length) return;

      function apply(tag) {
        var shown = 0;
        rows.forEach(function (row) {
          var tags = (row.getAttribute("data-izp-tags") || "").split(/\s+/);
          var show = tag === "all" || tags.indexOf(tag) > -1;
          if (show) { row.removeAttribute("hidden"); shown++; }
          else row.setAttribute("hidden", "");
        });
        chips.forEach(function (c) {
          var on_ = c.getAttribute("data-izp-tag") === tag;
          c.className = on_ ? "izp-chip is-on" : "izp-chip";
          c.setAttribute("aria-pressed", on_ ? "true" : "false");
        });
        if (none) {
          if (shown === 0) none.removeAttribute("hidden");
          else none.setAttribute("hidden", "");
        }
      }

      chips.forEach(function (c) {
        on(c, "click", function () { apply(c.getAttribute("data-izp-tag")); });
      });
      on(reset, "click", function () { apply("all"); });
    });
  }

  /* ============================================================
     6. THE MARK, EXTRUDED

     The hero logo is one SVG file stacked into slices along Z inside a
     CSS 3D container, which gives the mark a real edge that catches
     the light as it turns — no WebGL, no model, no second asset. The
     slices are built here rather than written into the markup so that
     a reader without JavaScript gets one clean flat logo instead of
     eighteen stacked copies.

     Rotation follows the pointer where there is one, and drifts gently
     otherwise. Under reduced-motion it is built and then left alone.
     ============================================================ */
  var SLICES = 18;
  var DEPTH = 1.5; /* px between slices */

  function initMedal(root) {
    all(root, "[data-izp-medal]").forEach(function (medal) {
      var stack = medal.querySelector("[data-izp-medal-stack]");
      var stage = medal.querySelector(".izp-medal-stage");
      var face = stack && stack.querySelector(".izp-medal-face");
      if (!stack || !stage || !face) return;

      /* back-to-front, so the front face stays last in the DOM */
      for (var i = SLICES; i >= 1; i--) {
        var slice = face.cloneNode(false);
        slice.className = "izp-medal-face izp-medal-face--slice";
        slice.style.transform = "translateZ(" + (-i * DEPTH).toFixed(2) + "px)";
        /* darkest at the back; the slice just behind the face is nearly
           the face's own colour, which is what makes it read as one
           solid object rather than a stack of prints */
        slice.style.setProperty("--izp-slice-b", (0.26 + (0.5 * (SLICES - i)) / SLICES).toFixed(3));
        stack.insertBefore(slice, face);
      }

      var restX = -12, restY = 20;
      var tx = restX, ty = restY, cx = restX, cy = restY;
      var frame = 0, idle = 0, pointer = false;

      function paint() {
        frame = 0;
        /* exponential ease: fast to follow, slow to settle */
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        stage.style.setProperty("--izp-rx", cx.toFixed(2) + "deg");
        stage.style.setProperty("--izp-ry", cy.toFixed(2) + "deg");
        if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) queue();
      }
      function queue() { if (!frame) frame = window.requestAnimationFrame(paint); }

      if (reduce) {
        stage.style.setProperty("--izp-rx", restX + "deg");
        stage.style.setProperty("--izp-ry", restY + "deg");
        return;
      }

      on(medal, "pointermove", function (ev) {
        if (ev.pointerType === "touch") return;
        pointer = true;
        var r = medal.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        tx = restX - py * 26;
        ty = restY + px * 34;
        queue();
      });
      on(medal, "pointerleave", function () {
        pointer = false;
        tx = restX;
        ty = restY;
        queue();
      });

      /* the idle drift: small, slow, and only while nobody is pointing
         at it — a logo that keeps moving under the cursor feels broken */
      var t0 = 0;
      function drift(now) {
        idle = window.requestAnimationFrame(drift);
        if (pointer) return;
        if (!t0) t0 = now;
        var s = (now - t0) / 1000;
        tx = restX + Math.sin(s * 0.45) * 3.5;
        ty = restY + Math.sin(s * 0.33) * 7;
        queue();
      }
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting && !idle) idle = window.requestAnimationFrame(drift);
            else if (!en.isIntersecting && idle) { window.cancelAnimationFrame(idle); idle = 0; }
          });
        }, { threshold: 0.1 });
        io.observe(medal);
      } else {
        idle = window.requestAnimationFrame(drift);
      }
      paint();
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    all(document, ".izp").forEach(function (root) {
      if (root.getAttribute("data-izp-ready") === "1") return;
      root.setAttribute("data-izp-ready", "1");
      initRail(root);
      initTabs(root);
      initFlow(root);
      initSwap(root);
      initFit(root);
      initMedal(root);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
