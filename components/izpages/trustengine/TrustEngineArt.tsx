/* ============================================================
   TrustEngineArt — the trust engine, drawn.

   GENERATED from prototypes/trust-engine-art/trust-engine.svg by
   scratchpad/te-art/convert-trust-engine.mjs.  DO NOT HAND-EDIT the
   path data: re-run the converter instead.

   The conversion camelCases attributes, keeps every id the source
   grouped for animation (te-hopper-1..5, te-gears, te-chamber,
   te-shafts, te-stamp, te-frontface, te-topface, te-endface,
   te-arc-top, te-lg-flange, te-rg-plate, te-logo) and adds only
   WRAPPER groups that carry no transform attribute of their own —
   a CSS transform replaces a transform attribute outright, so every
   moving part needs a clean wrapper inside the baked matrix rather
   than a class on the matrix group itself.

   Colour is entirely var()-driven: the source's te-* token scheme is
   declared in trust-engine-art.css under `.te-art`, dark and paper.
   Motion lives in the same sheet; there is no JavaScript here, and the
   machine paints complete with every animation removed.
   ============================================================ */

export function TrustEngineArt() {
  return (
    <div className="te-art">
      <p className="te-art-sr">
        A machine diagram: five labelled hoppers &mdash; identity, device, place, time and risk &mdash; feed one sealed
        evaluation chamber, whose output shaft drives a press that stamps an ALLOW verdict onto a ticket.
      </p>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1680 960" fontFamily="var(--mono, ui-monospace, monospace)" className="te-art-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <rect width="1680" height="960" fill="var(--te-bg,#0E0F11)" />
        <path d="M 0 0 V 960 M 80 0 V 960 M 160 0 V 960 M 240 0 V 960 M 320 0 V 960 M 400 0 V 960 M 480 0 V 960 M 560 0 V 960 M 640 0 V 960 M 720 0 V 960 M 800 0 V 960 M 880 0 V 960 M 960 0 V 960 M 1040 0 V 960 M 1120 0 V 960 M 1200 0 V 960 M 1280 0 V 960 M 1360 0 V 960 M 1440 0 V 960 M 1520 0 V 960 M 1600 0 V 960 M 1680 0 V 960 M 0 0 H 1680 M 0 80 H 1680 M 0 160 H 1680 M 0 240 H 1680 M 0 320 H 1680 M 0 400 H 1680 M 0 480 H 1680 M 0 560 H 1680 M 0 640 H 1680 M 0 720 H 1680 M 0 800 H 1680 M 0 880 H 1680 M 0 960 H 1680" stroke="var(--te-grid,rgba(185,174,156,0.04))" strokeWidth="1" fill="none" />
        <defs>
          <linearGradient id="te-lg-flange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--te-m2,#3C4049)" />
            <stop offset="0.5" stopColor="var(--te-m1,#262930)" />
            <stop offset="1" stopColor="var(--te-m0,#191B1F)" />
          </linearGradient>
          <radialGradient id="te-rg-plate" cx="0.42" cy="0.38" r="0.75">
            <stop offset="0" stopColor="var(--te-m2,#3C4049)" />
            <stop offset="0.55" stopColor="var(--te-m1,#262930)" />
            <stop offset="1" stopColor="var(--te-m0,#191B1F)" />
          </radialGradient>
          <path id="te-arc-top" d="M -86 0 A 86 86 0 0 1 86 0" fill="none" />
          <radialGradient id="te-rg-sheen" cx="0.36" cy="0.30" r="0.82">
            <stop offset="0" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.30" />
            <stop offset="0.55" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.03" />
            <stop offset="1" stopColor="var(--te-shadow,rgba(0,0,0,.55))" stopOpacity="0.34" />
          </radialGradient>
          <radialGradient id="te-rg-plate-sheen" cx="0.40" cy="0.34" r="0.80">
            <stop offset="0" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.22" />
            <stop offset="0.62" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.02" />
            <stop offset="1" stopColor="var(--te-shadow,rgba(0,0,0,.55))" stopOpacity="0.26" />
          </radialGradient>
          <linearGradient id="te-lg-bezel" x1="-150" y1="-150" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.34" />
            <stop offset="0.45" stopColor="var(--te-hi,#FFFFFF)" stopOpacity="0.02" />
            <stop offset="0.72" stopColor="var(--te-shadow,rgba(0,0,0,.55))" stopOpacity="0.20" />
            <stop offset="1" stopColor="var(--te-shadow,rgba(0,0,0,.55))" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id="te-lg-sweep" x1="-124" y1="0" x2="124" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--te-sweep,rgba(255,255,255,.10))" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--te-sweep,rgba(255,255,255,.10))" stopOpacity="1" />
            <stop offset="1" stopColor="var(--te-sweep,rgba(255,255,255,.10))" stopOpacity="0" />
          </linearGradient>
          <clipPath id="te-chamber-clip">
            <circle r="150" />
          </clipPath>
        </defs>
        <path d="M 733.0 555.0 L 1183.3 773.4 L 1183.3 333.4 L 733.0 115.0 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.55" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 733.0 555.0 L 620.4 609.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="4 7" />
        <path d="M 733.0 555.0 L 733.0 115.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="4 7" />
        <path d="M 733.0 555.0 L 1183.3 773.4" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="4 7" />
        <path d="M 703.6 540.7 L 1375.6 866.6 L 1292.5 907.0 L 1134.8 830.5 L 1091.5 851.5 L 577.1 602.0 Z" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.85" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 577.1 630.0 L 1091.5 879.5 L 1091.5 851.5 L 577.1 602.0 Z" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 1134.8 858.5 L 1091.5 879.5 L 1091.5 851.5 L 1134.8 830.5 Z" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.3" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 1134.8 858.5 L 1292.5 935.0 L 1292.5 907.0 L 1134.8 830.5 Z" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 1375.6 894.6 L 1292.5 935.0 L 1292.5 907.0 L 1375.6 866.6 Z" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.3" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
        <g id="te-hopper-1" className="te-hop te-hop-1">
          <path d="M 366.6 23.8 L 364.0 98.5" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          <path d="M 453.2 65.8 L 378.8 101.9 L 386.6 149.7 L 428.1 129.6 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 292.2 59.9 L 378.8 101.9 L 386.6 149.7 L 322.5 118.7 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 453.2 65.8 L 378.8 101.9 L 292.2 59.9 L 366.6 23.8 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.4" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 437.7 65.8 L 378.8 94.4 L 307.7 59.9 L 366.6 31.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 375.5 35.7 l 0 15.0 M 384.4 40.0 l 0 15.5 M 393.3 44.3 l 0 10.8 M 402.1 48.6 l 0 5.5 M 411.0 52.9 l 0 4.2 M 419.9 57.2 l 0 8.3 M 428.8 61.5 l 0 13.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.55" fill="none" />
          <path d="M 378.8 101.9 L 378.8 94.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 292.2 59.9 L 307.7 59.9" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 453.2 65.8 L 437.7 65.8" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 292.2 59.9 L 378.8 101.9 L 386.6 149.7 L 322.5 118.7 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="311.2" cy="81.2" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="335.5" cy="92.9" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="359.7" cy="104.7" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="323.3" cy="77.0" r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" />
          <g transform="matrix(-0.8660 0.4200 0 -1 421.2 114.4)">
            <circle r="11" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 429.0 118.2)">
            <circle r="7.5" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
          </g>
        </g>
        <path d="M 430.3 115.6 L 650.3 222.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 427.7 120.8 L 647.7 227.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 429.0 118.2 L 649.0 224.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        <g id="te-hopper-2" className="te-hop te-hop-2">
          <path d="M 406.6 101.2 L 404.0 175.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          <path d="M 493.2 143.2 L 418.8 179.3 L 426.6 227.1 L 468.1 207.0 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 332.2 137.3 L 418.8 179.3 L 426.6 227.1 L 362.5 196.1 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 493.2 143.2 L 418.8 179.3 L 332.2 137.3 L 406.6 101.2 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.4" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 477.7 143.2 L 418.8 171.8 L 347.7 137.3 L 406.6 108.8 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 415.5 113.1 l 0 15.0 M 424.4 117.4 l 0 15.5 M 433.3 121.7 l 0 10.8 M 442.1 126.0 l 0 5.5 M 451.0 130.3 l 0 4.2 M 459.9 134.6 l 0 8.3 M 468.8 138.9 l 0 13.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.55" fill="none" />
          <path d="M 418.8 179.3 L 418.8 171.8" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 332.2 137.3 L 347.7 137.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 493.2 143.2 L 477.7 143.2" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 332.2 137.3 L 418.8 179.3 L 426.6 227.1 L 362.5 196.1 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="351.2" cy="158.6" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="375.5" cy="170.3" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="399.7" cy="182.1" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="363.3" cy="154.4" r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" />
          <g transform="matrix(-0.8660 0.4200 0 -1 461.2 191.8)">
            <circle r="11" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 469.0 195.6)">
            <circle r="7.5" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
          </g>
        </g>
        <path d="M 470.3 193.0 L 650.3 280.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 467.7 198.2 L 647.7 285.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 469.0 195.6 L 649.0 282.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        <g id="te-hopper-3" className="te-hop te-hop-3">
          <path d="M 428.6 178.9 L 426.0 253.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          <path d="M 515.2 220.9 L 440.8 257.0 L 448.6 304.8 L 490.1 284.7 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 354.2 215.0 L 440.8 257.0 L 448.6 304.8 L 384.5 273.7 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 515.2 220.9 L 440.8 257.0 L 354.2 215.0 L 428.6 178.9 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.4" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 499.7 220.9 L 440.8 249.4 L 369.7 215.0 L 428.6 186.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 437.5 190.7 l 0 15.0 M 446.4 195.0 l 0 15.5 M 455.3 199.3 l 0 10.8 M 464.1 203.7 l 0 5.5 M 473.0 208.0 l 0 4.2 M 481.9 212.3 l 0 8.3 M 490.8 216.6 l 0 13.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.55" fill="none" />
          <path d="M 440.8 257.0 L 440.8 249.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 354.2 215.0 L 369.7 215.0" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 515.2 220.9 L 499.7 220.9" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 354.2 215.0 L 440.8 257.0 L 448.6 304.8 L 384.5 273.7 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="373.2" cy="236.2" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="397.5" cy="248.0" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="421.7" cy="259.8" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="385.3" cy="232.0" r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" />
          <g transform="matrix(-0.8660 0.4200 0 -1 483.2 269.5)">
            <circle r="11" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 491.0 273.2)">
            <circle r="7.5" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
          </g>
        </g>
        <path d="M 492.3 270.6 L 650.3 347.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 489.7 275.8 L 647.7 352.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 491.0 273.2 L 649.0 349.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        <g id="te-hopper-4" className="te-hop te-hop-4">
          <path d="M 448.6 253.6 L 446.0 328.3" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          <path d="M 535.2 295.6 L 460.8 331.7 L 468.6 379.5 L 510.1 359.4 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 374.2 289.7 L 460.8 331.7 L 468.6 379.5 L 404.5 348.4 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 535.2 295.6 L 460.8 331.7 L 374.2 289.7 L 448.6 253.6 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.4" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 519.7 295.6 L 460.8 324.1 L 389.7 289.7 L 448.6 261.1 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 457.5 265.4 l 0 15.0 M 466.4 269.7 l 0 15.5 M 475.3 274.0 l 0 10.8 M 484.1 278.4 l 0 5.5 M 493.0 282.7 l 0 4.2 M 501.9 287.0 l 0 8.3 M 510.8 291.3 l 0 13.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.55" fill="none" />
          <path d="M 460.8 331.7 L 460.8 324.1" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 374.2 289.7 L 389.7 289.7" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 535.2 295.6 L 519.7 295.6" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 374.2 289.7 L 460.8 331.7 L 468.6 379.5 L 404.5 348.4 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="393.2" cy="310.9" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="417.5" cy="322.7" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="441.7" cy="334.5" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="405.3" cy="306.7" r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" />
          <g transform="matrix(-0.8660 0.4200 0 -1 503.2 344.2)">
            <circle r="11" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 511.0 347.9)">
            <circle r="7.5" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
          </g>
        </g>
        <path d="M 512.3 345.3 L 650.3 412.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 509.7 350.5 L 647.7 417.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 511.0 347.9 L 649.0 414.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        <g id="te-hopper-5" className="te-hop te-hop-5">
          <path d="M 468.6 333.3 L 466.0 408.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" fill="none" />
          <path d="M 555.2 375.3 L 480.8 411.4 L 488.6 459.2 L 530.1 439.1 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 394.2 369.4 L 480.8 411.4 L 488.6 459.2 L 424.5 428.1 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 555.2 375.3 L 480.8 411.4 L 394.2 369.4 L 468.6 333.3 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.4" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 539.7 375.3 L 480.8 403.8 L 409.7 369.4 L 468.6 340.8 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 477.5 345.1 l 0 15.0 M 486.4 349.4 l 0 15.5 M 495.3 353.7 l 0 10.8 M 504.1 358.1 l 0 5.5 M 513.0 362.4 l 0 4.2 M 521.9 366.7 l 0 8.3 M 530.8 371.0 l 0 13.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.7" strokeOpacity="0.55" fill="none" />
          <path d="M 480.8 411.4 L 480.8 403.8" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 394.2 369.4 L 409.7 369.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 555.2 375.3 L 539.7 375.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
          <path d="M 394.2 369.4 L 480.8 411.4 L 488.6 459.2 L 424.5 428.1 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="413.2" cy="390.6" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="437.5" cy="402.4" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="461.7" cy="414.2" r="2.4" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="425.3" cy="386.4" r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" />
          <g transform="matrix(-0.8660 0.4200 0 -1 523.2 423.9)">
            <circle r="11" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 531.0 427.6)">
            <circle r="7.5" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
          </g>
        </g>
        <path d="M 532.3 425.0 L 650.3 482.3" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 529.7 430.2 L 647.7 487.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
        <path d="M 531.0 427.6 L 649.0 484.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        <g id="te-shafts">
          <path d="M 650.3 222.3 L 760.2 289.6" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 647.7 227.5 L 757.7 294.8" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 649.0 224.9 L 759.0 292.2" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
          <path d="M 650.3 280.3 L 832.1 382.5" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 647.7 285.5 L 829.6 387.7" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 649.0 282.9 L 830.9 385.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
          <path d="M 650.3 347.3 L 775.0 421.7" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 647.7 352.5 L 772.4 426.9" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 649.0 349.9 L 773.7 424.3" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
          <path d="M 650.3 412.3 L 742.9 471.2" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 647.7 417.5 L 740.4 476.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 649.0 414.9 L 741.7 473.8" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
          <path d="M 650.3 482.3 L 729.9 534.9" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 647.7 487.5 L 727.4 540.1" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.9" strokeLinecap="round" fill="none" />
          <path d="M 649.0 484.9 L 728.7 537.5" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" />
        </g>
        <g id="te-gears">
          <g transform="matrix(-0.8660 0.4200 0 -1 750.3 288.0)">
            <g className="te-gear te-gear-a">
              <path d="M 47.5 -6.7 L 56.9 -2.6 L 56.9 2.6 L 47.5 6.7 L 45.7 14.6 L 52.4 22.4 L 50.2 27.0 L 39.9 26.6 L 34.8 33.0 L 37.5 42.9 L 33.5 46.1 L 24.4 41.3 L 17.1 44.9 L 15.2 54.9 L 10.2 56.1 L 4.1 47.8 L -4.1 47.8 L -10.2 56.1 L -15.2 54.9 L -17.1 44.9 L -24.4 41.3 L -33.5 46.1 L -37.5 42.9 L -34.8 33.0 L -39.9 26.6 L -50.2 27.0 L -52.4 22.4 L -45.7 14.6 L -47.5 6.7 L -56.9 2.6 L -56.9 -2.6 L -47.5 -6.7 L -45.7 -14.6 L -52.4 -22.4 L -50.2 -27.0 L -39.9 -26.6 L -34.8 -33.0 L -37.5 -42.9 L -33.5 -46.1 L -24.4 -41.3 L -17.1 -44.9 L -15.2 -54.9 L -10.2 -56.1 L -4.1 -47.8 L 4.1 -47.8 L 10.2 -56.1 L 15.2 -54.9 L 17.1 -44.9 L 24.4 -41.3 L 33.5 -46.1 L 37.5 -42.9 L 34.8 -33.0 L 39.9 -26.6 L 50.2 -27.0 L 52.4 -22.4 L 45.7 -14.6 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 759.0 292.2)">
            <g className="te-gear te-gear-a">
              <path d="M 47.5 -6.7 L 56.9 -2.6 L 56.9 2.6 L 47.5 6.7 L 45.7 14.6 L 52.4 22.4 L 50.2 27.0 L 39.9 26.6 L 34.8 33.0 L 37.5 42.9 L 33.5 46.1 L 24.4 41.3 L 17.1 44.9 L 15.2 54.9 L 10.2 56.1 L 4.1 47.8 L -4.1 47.8 L -10.2 56.1 L -15.2 54.9 L -17.1 44.9 L -24.4 41.3 L -33.5 46.1 L -37.5 42.9 L -34.8 33.0 L -39.9 26.6 L -50.2 27.0 L -52.4 22.4 L -45.7 14.6 L -47.5 6.7 L -56.9 2.6 L -56.9 -2.6 L -47.5 -6.7 L -45.7 -14.6 L -52.4 -22.4 L -50.2 -27.0 L -39.9 -26.6 L -34.8 -33.0 L -37.5 -42.9 L -33.5 -46.1 L -24.4 -41.3 L -17.1 -44.9 L -15.2 -54.9 L -10.2 -56.1 L -4.1 -47.8 L 4.1 -47.8 L 10.2 -56.1 L 15.2 -54.9 L 17.1 -44.9 L 24.4 -41.3 L 33.5 -46.1 L 37.5 -42.9 L 34.8 -33.0 L 39.9 -26.6 L 50.2 -27.0 L 52.4 -22.4 L 45.7 -14.6 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="41" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 26.9 26.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -26.9 26.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -26.9 -26.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 26.9 -26.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 822.2 380.9)">
            <g className="te-gear te-gear-b">
              <path d="M 41.5 -6.3 L 50.9 -2.5 L 50.9 2.5 L 41.5 6.3 L 39.7 13.7 L 46.3 21.5 L 44.0 25.9 L 33.9 24.9 L 28.8 30.6 L 31.0 40.5 L 26.9 43.3 L 18.4 37.7 L 11.2 40.5 L 8.6 50.3 L 3.7 50.9 L -1.2 42.0 L -8.9 41.1 L -15.8 48.5 L -20.4 46.8 L -20.6 36.6 L -26.9 32.2 L -36.5 35.6 L -39.8 31.9 L -35.2 22.8 L -38.8 16.0 L -48.9 14.6 L -50.0 9.8 L -41.8 3.9 L -41.8 -3.9 L -50.0 -9.8 L -48.9 -14.6 L -38.8 -16.0 L -35.2 -22.8 L -39.8 -31.9 L -36.5 -35.6 L -26.9 -32.2 L -20.6 -36.6 L -20.4 -46.8 L -15.8 -48.5 L -8.9 -41.1 L -1.2 -42.0 L 3.7 -50.9 L 8.6 -50.3 L 11.2 -40.5 L 18.4 -37.7 L 26.9 -43.3 L 31.0 -40.5 L 28.8 -30.6 L 33.9 -24.9 L 44.0 -25.9 L 46.3 -21.5 L 39.7 -13.7 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 830.9 385.1)">
            <g className="te-gear te-gear-b">
              <path d="M 41.5 -6.3 L 50.9 -2.5 L 50.9 2.5 L 41.5 6.3 L 39.7 13.7 L 46.3 21.5 L 44.0 25.9 L 33.9 24.9 L 28.8 30.6 L 31.0 40.5 L 26.9 43.3 L 18.4 37.7 L 11.2 40.5 L 8.6 50.3 L 3.7 50.9 L -1.2 42.0 L -8.9 41.1 L -15.8 48.5 L -20.4 46.8 L -20.6 36.6 L -26.9 32.2 L -36.5 35.6 L -39.8 31.9 L -35.2 22.8 L -38.8 16.0 L -48.9 14.6 L -50.0 9.8 L -41.8 3.9 L -41.8 -3.9 L -50.0 -9.8 L -48.9 -14.6 L -38.8 -16.0 L -35.2 -22.8 L -39.8 -31.9 L -36.5 -35.6 L -26.9 -32.2 L -20.6 -36.6 L -20.4 -46.8 L -15.8 -48.5 L -8.9 -41.1 L -1.2 -42.0 L 3.7 -50.9 L 8.6 -50.3 L 11.2 -40.5 L 18.4 -37.7 L 26.9 -43.3 L 31.0 -40.5 L 28.8 -30.6 L 33.9 -24.9 L 44.0 -25.9 L 46.3 -21.5 L 39.7 -13.7 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="35" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 22.6 22.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -22.6 22.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -22.6 -22.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 22.6 -22.6" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 765.0 420.1)">
            <g className="te-gear te-gear-c">
              <path d="M 43.5 -6.6 L 52.9 -2.6 L 52.9 2.6 L 43.5 6.6 L 41.6 14.4 L 48.1 22.3 L 45.7 26.9 L 35.5 26.0 L 30.1 32.1 L 32.2 42.1 L 28.0 45.0 L 19.3 39.5 L 11.8 42.4 L 8.9 52.2 L 3.8 52.9 L -1.3 44.0 L -9.3 43.0 L -16.4 50.4 L -21.2 48.6 L -21.6 38.4 L -28.2 33.8 L -37.9 37.0 L -41.3 33.2 L -36.9 23.9 L -40.7 16.8 L -50.8 15.2 L -52.0 10.2 L -43.8 4.0 L -43.8 -4.0 L -52.0 -10.2 L -50.8 -15.2 L -40.7 -16.8 L -36.9 -23.9 L -41.3 -33.2 L -37.9 -37.0 L -28.2 -33.8 L -21.6 -38.4 L -21.2 -48.6 L -16.4 -50.4 L -9.3 -43.0 L -1.3 -44.0 L 3.8 -52.9 L 8.9 -52.2 L 11.8 -42.4 L 19.3 -39.5 L 28.0 -45.0 L 32.2 -42.1 L 30.1 -32.1 L 35.5 -26.0 L 45.7 -26.9 L 48.1 -22.3 L 41.6 -14.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 773.7 424.3)">
            <g className="te-gear te-gear-c">
              <path d="M 43.5 -6.6 L 52.9 -2.6 L 52.9 2.6 L 43.5 6.6 L 41.6 14.4 L 48.1 22.3 L 45.7 26.9 L 35.5 26.0 L 30.1 32.1 L 32.2 42.1 L 28.0 45.0 L 19.3 39.5 L 11.8 42.4 L 8.9 52.2 L 3.8 52.9 L -1.3 44.0 L -9.3 43.0 L -16.4 50.4 L -21.2 48.6 L -21.6 38.4 L -28.2 33.8 L -37.9 37.0 L -41.3 33.2 L -36.9 23.9 L -40.7 16.8 L -50.8 15.2 L -52.0 10.2 L -43.8 4.0 L -43.8 -4.0 L -52.0 -10.2 L -50.8 -15.2 L -40.7 -16.8 L -36.9 -23.9 L -41.3 -33.2 L -37.9 -37.0 L -28.2 -33.8 L -21.6 -38.4 L -21.2 -48.6 L -16.4 -50.4 L -9.3 -43.0 L -1.3 -44.0 L 3.8 -52.9 L 8.9 -52.2 L 11.8 -42.4 L 19.3 -39.5 L 28.0 -45.0 L 32.2 -42.1 L 30.1 -32.1 L 35.5 -26.0 L 45.7 -26.9 L 48.1 -22.3 L 41.6 -14.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="37" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 24.0 24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -24.0 24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -24.0 -24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 24.0 -24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 733.0 469.6)">
            <g className="te-gear te-gear-d">
              <path d="M 33.5 -6.0 L 42.9 -2.5 L 42.9 2.5 L 33.5 6.0 L 31.4 13.1 L 37.4 21.1 L 34.8 25.3 L 24.9 23.1 L 19.4 28.0 L 20.1 38.0 L 15.6 40.1 L 8.5 32.9 L 1.2 34.0 L -3.7 42.8 L -8.5 42.1 L -10.7 32.3 L -17.4 29.2 L -26.3 34.1 L -30.0 30.8 L -26.4 21.4 L -30.4 15.2 L -40.5 14.5 L -41.9 9.7 L -33.8 3.7 L -33.8 -3.7 L -41.9 -9.7 L -40.5 -14.5 L -30.4 -15.2 L -26.4 -21.4 L -30.0 -30.8 L -26.3 -34.1 L -17.4 -29.2 L -10.7 -32.3 L -8.5 -42.1 L -3.7 -42.8 L 1.2 -34.0 L 8.5 -32.9 L 15.6 -40.1 L 20.1 -38.0 L 19.4 -28.0 L 24.9 -23.1 L 34.8 -25.3 L 37.4 -21.1 L 31.4 -13.1 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 741.7 473.8)">
            <g className="te-gear te-gear-d">
              <path d="M 33.5 -6.0 L 42.9 -2.5 L 42.9 2.5 L 33.5 6.0 L 31.4 13.1 L 37.4 21.1 L 34.8 25.3 L 24.9 23.1 L 19.4 28.0 L 20.1 38.0 L 15.6 40.1 L 8.5 32.9 L 1.2 34.0 L -3.7 42.8 L -8.5 42.1 L -10.7 32.3 L -17.4 29.2 L -26.3 34.1 L -30.0 30.8 L -26.4 21.4 L -30.4 15.2 L -40.5 14.5 L -41.9 9.7 L -33.8 3.7 L -33.8 -3.7 L -41.9 -9.7 L -40.5 -14.5 L -30.4 -15.2 L -26.4 -21.4 L -30.0 -30.8 L -26.3 -34.1 L -17.4 -29.2 L -10.7 -32.3 L -8.5 -42.1 L -3.7 -42.8 L 1.2 -34.0 L 8.5 -32.9 L 15.6 -40.1 L 20.1 -38.0 L 19.4 -28.0 L 24.9 -23.1 L 34.8 -25.3 L 37.4 -21.1 L 31.4 -13.1 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="27" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 17.0 17.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -17.0 17.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -17.0 -17.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 17.0 -17.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 728.7 537.5)">
            <g className="te-gear te-gear-e">
              <path d="M 21.5 -4.7 L 30.9 -2.2 L 30.9 2.2 L 21.5 4.7 L 19.5 10.2 L 25.1 18.2 L 22.3 21.5 L 13.4 17.4 L 8.4 20.3 L 7.5 30.1 L 3.2 30.8 L -0.9 22.0 L -6.7 21.0 L -13.6 27.9 L -17.3 25.7 L -14.8 16.2 L -18.6 11.8 L -28.3 12.6 L -29.8 8.5 L -21.8 2.9 L -21.8 -2.9 L -29.8 -8.5 L -28.3 -12.6 L -18.6 -11.8 L -14.8 -16.2 L -17.3 -25.7 L -13.6 -27.9 L -6.7 -21.0 L -0.9 -22.0 L 3.2 -30.8 L 7.5 -30.1 L 8.4 -20.3 L 13.4 -17.4 L 22.3 -21.5 L 25.1 -18.2 L 19.5 -10.2 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="15" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 765.0 273.1 L 869.0 323.5" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 817.0 298.3)">
            <g className="te-gear te-gear-f">
              <path d="M 15.5 -3.9 L 24.9 -2.0 L 24.9 2.0 L 15.5 3.9 L 13.7 8.3 L 19.0 16.2 L 16.2 19.0 L 8.3 13.7 L 3.9 15.5 L 2.0 24.9 L -2.0 24.9 L -3.9 15.5 L -8.3 13.7 L -16.2 19.0 L -19.0 16.2 L -13.7 8.3 L -15.5 3.9 L -24.9 2.0 L -24.9 -2.0 L -15.5 -3.9 L -13.7 -8.3 L -19.0 -16.2 L -16.2 -19.0 L -8.3 -13.7 L -3.9 -15.5 L -2.0 -24.9 L 2.0 -24.9 L 3.9 -15.5 L 8.3 -13.7 L 16.2 -19.0 L 19.0 -16.2 L 13.7 -8.3 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="9" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 650.7 314.7 L 754.7 365.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 702.7 339.9)">
            <g className="te-gear te-gear-g">
              <path d="M 14.6 -3.6 L 23.9 -1.9 L 23.9 1.9 L 14.6 3.6 L 12.9 7.7 L 18.2 15.6 L 15.6 18.2 L 7.7 12.9 L 3.6 14.6 L 1.9 23.9 L -1.9 23.9 L -3.6 14.6 L -7.7 12.9 L -15.6 18.2 L -18.2 15.6 L -12.9 7.7 L -14.6 3.6 L -23.9 1.9 L -23.9 -1.9 L -14.6 -3.6 L -12.9 -7.7 L -18.2 -15.6 L -15.6 -18.2 L -7.7 -12.9 L -3.6 -14.6 L -1.9 -23.9 L 1.9 -23.9 L 3.6 -14.6 L 7.7 -12.9 L 15.6 -18.2 L 18.2 -15.6 L 12.9 -7.7 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="8" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 884.6 433.1 L 988.5 483.5" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 927.9 454.1)">
            <g className="te-gear te-gear-h">
              <path d="M 57.6 -7.0 L 66.9 -2.6 L 66.9 2.6 L 57.6 7.0 L 55.9 15.5 L 62.9 23.2 L 60.8 28.1 L 50.5 28.5 L 45.7 35.7 L 49.2 45.5 L 45.5 49.2 L 35.7 45.7 L 28.5 50.5 L 28.1 60.8 L 23.2 62.9 L 15.5 55.9 L 7.0 57.6 L 2.6 66.9 L -2.6 66.9 L -7.0 57.6 L -15.5 55.9 L -23.2 62.9 L -28.1 60.8 L -28.5 50.5 L -35.7 45.7 L -45.5 49.2 L -49.2 45.5 L -45.7 35.7 L -50.5 28.5 L -60.8 28.1 L -62.9 23.2 L -55.9 15.5 L -57.6 7.0 L -66.9 2.6 L -66.9 -2.6 L -57.6 -7.0 L -55.9 -15.5 L -62.9 -23.2 L -60.8 -28.1 L -50.5 -28.5 L -45.7 -35.7 L -49.2 -45.5 L -45.5 -49.2 L -35.7 -45.7 L -28.5 -50.5 L -28.1 -60.8 L -23.2 -62.9 L -15.5 -55.9 L -7.0 -57.6 L -2.6 -66.9 L 2.6 -66.9 L 7.0 -57.6 L 15.5 -55.9 L 23.2 -62.9 L 28.1 -60.8 L 28.5 -50.5 L 35.7 -45.7 L 45.5 -49.2 L 49.2 -45.5 L 45.7 -35.7 L 50.5 -28.5 L 60.8 -28.1 L 62.9 -23.2 L 55.9 -15.5 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 936.5 458.3)">
            <g className="te-gear te-gear-h">
              <path d="M 57.6 -7.0 L 66.9 -2.6 L 66.9 2.6 L 57.6 7.0 L 55.9 15.5 L 62.9 23.2 L 60.8 28.1 L 50.5 28.5 L 45.7 35.7 L 49.2 45.5 L 45.5 49.2 L 35.7 45.7 L 28.5 50.5 L 28.1 60.8 L 23.2 62.9 L 15.5 55.9 L 7.0 57.6 L 2.6 66.9 L -2.6 66.9 L -7.0 57.6 L -15.5 55.9 L -23.2 62.9 L -28.1 60.8 L -28.5 50.5 L -35.7 45.7 L -45.5 49.2 L -49.2 45.5 L -45.7 35.7 L -50.5 28.5 L -60.8 28.1 L -62.9 23.2 L -55.9 15.5 L -57.6 7.0 L -66.9 2.6 L -66.9 -2.6 L -57.6 -7.0 L -55.9 -15.5 L -62.9 -23.2 L -60.8 -28.1 L -50.5 -28.5 L -45.7 -35.7 L -49.2 -45.5 L -45.5 -49.2 L -35.7 -45.7 L -28.5 -50.5 L -28.1 -60.8 L -23.2 -62.9 L -15.5 -55.9 L -7.0 -57.6 L -2.6 -66.9 L 2.6 -66.9 L 7.0 -57.6 L 15.5 -55.9 L 23.2 -62.9 L 28.1 -60.8 L 28.5 -50.5 L 35.7 -45.7 L 45.5 -49.2 L 49.2 -45.5 L 45.7 -35.7 L 50.5 -28.5 L 60.8 -28.1 L 62.9 -23.2 L 55.9 -15.5 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="51" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 33.9 33.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -33.9 33.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -33.9 -33.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 33.9 -33.9" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 997.1 437.7 L 1101.1 488.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 1040.4 458.7)">
            <g className="te-gear te-gear-i">
              <path d="M 39.5 -6.5 L 48.9 -2.6 L 48.9 2.6 L 39.5 6.5 L 37.4 14.1 L 43.7 22.2 L 41.1 26.7 L 31.0 25.3 L 25.3 31.0 L 26.7 41.1 L 22.2 43.7 L 14.1 37.4 L 6.5 39.5 L 2.6 48.9 L -2.6 48.9 L -6.5 39.5 L -14.1 37.4 L -22.2 43.7 L -26.7 41.1 L -25.3 31.0 L -31.0 25.3 L -41.1 26.7 L -43.7 22.2 L -37.4 14.1 L -39.5 6.5 L -48.9 2.6 L -48.9 -2.6 L -39.5 -6.5 L -37.4 -14.1 L -43.7 -22.2 L -41.1 -26.7 L -31.0 -25.3 L -25.3 -31.0 L -26.7 -41.1 L -22.2 -43.7 L -14.1 -37.4 L -6.5 -39.5 L -2.6 -48.9 L 2.6 -48.9 L 6.5 -39.5 L 14.1 -37.4 L 22.2 -43.7 L 26.7 -41.1 L 25.3 -31.0 L 31.0 -25.3 L 41.1 -26.7 L 43.7 -22.2 L 37.4 -14.1 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 1049.1 462.9)">
            <g className="te-gear te-gear-i">
              <path d="M 39.5 -6.5 L 48.9 -2.6 L 48.9 2.6 L 39.5 6.5 L 37.4 14.1 L 43.7 22.2 L 41.1 26.7 L 31.0 25.3 L 25.3 31.0 L 26.7 41.1 L 22.2 43.7 L 14.1 37.4 L 6.5 39.5 L 2.6 48.9 L -2.6 48.9 L -6.5 39.5 L -14.1 37.4 L -22.2 43.7 L -26.7 41.1 L -25.3 31.0 L -31.0 25.3 L -41.1 26.7 L -43.7 22.2 L -37.4 14.1 L -39.5 6.5 L -48.9 2.6 L -48.9 -2.6 L -39.5 -6.5 L -37.4 -14.1 L -43.7 -22.2 L -41.1 -26.7 L -31.0 -25.3 L -25.3 -31.0 L -26.7 -41.1 L -22.2 -43.7 L -14.1 -37.4 L -6.5 -39.5 L -2.6 -48.9 L 2.6 -48.9 L 6.5 -39.5 L 14.1 -37.4 L 22.2 -43.7 L 26.7 -41.1 L 25.3 -31.0 L 31.0 -25.3 L 41.1 -26.7 L 43.7 -22.2 L 37.4 -14.1 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="33" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 21.2 21.2" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -21.2 21.2" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -21.2 -21.2" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 21.2 -21.2" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 953.8 596.7 L 1057.8 647.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 997.1 617.7)">
            <g className="te-gear te-gear-j">
              <path d="M 43.5 -6.6 L 52.9 -2.6 L 52.9 2.6 L 43.5 6.6 L 41.6 14.4 L 48.1 22.3 L 45.7 26.9 L 35.5 26.0 L 30.1 32.1 L 32.2 42.1 L 28.0 45.0 L 19.3 39.5 L 11.8 42.4 L 8.9 52.2 L 3.8 52.9 L -1.3 44.0 L -9.3 43.0 L -16.4 50.4 L -21.2 48.6 L -21.6 38.4 L -28.2 33.8 L -37.9 37.0 L -41.3 33.2 L -36.9 23.9 L -40.7 16.8 L -50.8 15.2 L -52.0 10.2 L -43.8 4.0 L -43.8 -4.0 L -52.0 -10.2 L -50.8 -15.2 L -40.7 -16.8 L -36.9 -23.9 L -41.3 -33.2 L -37.9 -37.0 L -28.2 -33.8 L -21.6 -38.4 L -21.2 -48.6 L -16.4 -50.4 L -9.3 -43.0 L -1.3 -44.0 L 3.8 -52.9 L 8.9 -52.2 L 11.8 -42.4 L 19.3 -39.5 L 28.0 -45.0 L 32.2 -42.1 L 30.1 -32.1 L 35.5 -26.0 L 45.7 -26.9 L 48.1 -22.3 L 41.6 -14.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.9" />
            </g>
          </g>
          <g transform="matrix(-0.8660 0.4200 0 -1 1005.8 621.9)">
            <g className="te-gear te-gear-j">
              <path d="M 43.5 -6.6 L 52.9 -2.6 L 52.9 2.6 L 43.5 6.6 L 41.6 14.4 L 48.1 22.3 L 45.7 26.9 L 35.5 26.0 L 30.1 32.1 L 32.2 42.1 L 28.0 45.0 L 19.3 39.5 L 11.8 42.4 L 8.9 52.2 L 3.8 52.9 L -1.3 44.0 L -9.3 43.0 L -16.4 50.4 L -21.2 48.6 L -21.6 38.4 L -28.2 33.8 L -37.9 37.0 L -41.3 33.2 L -36.9 23.9 L -40.7 16.8 L -50.8 15.2 L -52.0 10.2 L -43.8 4.0 L -43.8 -4.0 L -52.0 -10.2 L -50.8 -15.2 L -40.7 -16.8 L -36.9 -23.9 L -41.3 -33.2 L -37.9 -37.0 L -28.2 -33.8 L -21.6 -38.4 L -21.2 -48.6 L -16.4 -50.4 L -9.3 -43.0 L -1.3 -44.0 L 3.8 -52.9 L 8.9 -52.2 L 11.8 -42.4 L 19.3 -39.5 L 28.0 -45.0 L 32.2 -42.1 L 30.1 -32.1 L 35.5 -26.0 L 45.7 -26.9 L 48.1 -22.3 L 41.6 -14.4 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="37" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <path d="M 7.8 7.8 L 24.0 24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 7.8 L -24.0 24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M -7.8 -7.8 L -24.0 -24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <path d="M 7.8 -7.8 L 24.0 -24.0" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
          <path d="M 910.5 315.7 L 1014.5 366.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
          <g transform="matrix(-0.8660 0.4200 0 -1 962.5 340.9)">
            <g className="te-gear te-gear-k">
              <path d="M 19.5 -4.3 L 28.9 -2.0 L 28.9 2.0 L 19.5 4.3 L 17.7 9.3 L 23.5 17.0 L 20.9 20.1 L 12.2 15.8 L 7.6 18.5 L 7.0 28.1 L 3.0 28.8 L -0.8 20.0 L -6.0 19.1 L -12.7 26.1 L -16.2 24.0 L -13.5 14.8 L -16.9 10.7 L -26.5 11.8 L -27.9 8.0 L -19.8 2.6 L -19.8 -2.6 L -27.9 -8.0 L -26.5 -11.8 L -16.9 -10.7 L -13.5 -14.8 L -16.2 -24.0 L -12.7 -26.1 L -6.0 -19.1 L -0.8 -20.0 L 3.0 -28.8 L 7.0 -28.1 L 7.6 -18.5 L 12.2 -15.8 L 20.9 -20.1 L 23.5 -17.0 L 17.7 -9.3 Z" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" strokeLinejoin="round" />
              <circle r="13" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
              <circle r="10" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" />
              <circle r="3.6" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            </g>
          </g>
        </g>
        <g transform="matrix(-0.8660 0.4200 0 1 1183.3 333.4)" id="te-endface">
          <path d="M 0 0 L 130 0 L 130 440 L 0 440 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="65" cy="250" r="27" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" />
          <circle cx="65" cy="250" r="13" fill="var(--te-ghost,rgba(14,15,17,0.72))" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <g transform="translate(65 250)">
            <g className="te-pulley">
              <path d="M 0 -22 L 0 22 M -22 0 L 22 0" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="0.55" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </g>
        <g transform="matrix(0.8660 0.4200 -0.8660 0.4200 733.0 115.0)" id="te-topface">
          <path d="M 0 0 L 520 0 L 520 130 L 0 130 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="86" y="18" width="342" height="96" rx="8" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          <g transform="translate(150 66)">
            <circle r="31" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" />
            <circle r="25" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
            <path d="M -12.5 21.7 L -10.0 17.3 M -21.7 12.5 L -17.3 10.0 M -25.0 0.0 L -20.0 0.0 M -21.7 -12.5 L -17.3 -10.0 M -12.5 -21.7 L -10.0 -17.3 M -0.0 -25.0 L -0.0 -20.0 M 12.5 -21.7 L 10.0 -17.3 M 21.7 -12.5 L 17.3 -10.0 M 25.0 -0.0 L 20.0 -0.0 M 21.7 12.5 L 17.3 10.0 M 12.5 21.7 L 10.0 17.3" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
            <g className="te-nd-boost te-nd-boost-1">
              <g className="te-nd te-nd-1">
                <path d="M 0 0 L -16.8 -8.9" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.3" />
              </g>
            </g>
            <circle r="2.6" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          </g>
          <g transform="translate(256 66)">
            <circle r="31" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" />
            <circle r="25" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
            <path d="M -12.5 21.7 L -10.0 17.3 M -21.7 12.5 L -17.3 10.0 M -25.0 0.0 L -20.0 0.0 M -21.7 -12.5 L -17.3 -10.0 M -12.5 -21.7 L -10.0 -17.3 M -0.0 -25.0 L -0.0 -20.0 M 12.5 -21.7 L 10.0 -17.3 M 21.7 -12.5 L 17.3 -10.0 M 25.0 -0.0 L 20.0 -0.0 M 21.7 12.5 L 17.3 10.0 M 12.5 21.7 L 10.0 17.3" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
            <g className="te-nd-boost te-nd-boost-2">
              <g className="te-nd te-nd-2">
                <path d="M 0 0 L -8.3 -17.1" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.3" />
              </g>
            </g>
            <circle r="2.6" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          </g>
          <g transform="translate(362 66)">
            <circle r="31" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.2" />
            <circle r="25" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" />
            <path d="M -12.5 21.7 L -10.0 17.3 M -21.7 12.5 L -17.3 10.0 M -25.0 0.0 L -20.0 0.0 M -21.7 -12.5 L -17.3 -10.0 M -12.5 -21.7 L -10.0 -17.3 M -0.0 -25.0 L -0.0 -20.0 M 12.5 -21.7 L 10.0 -17.3 M 21.7 -12.5 L 17.3 -10.0 M 25.0 -0.0 L 20.0 -0.0 M 21.7 12.5 L 17.3 10.0 M 12.5 21.7 L 10.0 17.3" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.8" fill="none" />
            <g className="te-nd-boost te-nd-boost-3">
              <g className="te-nd te-nd-3">
                <path d="M 0 0 L 7.1 -17.6" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.3" />
              </g>
            </g>
            <circle r="2.6" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          </g>
          <circle cx="66" cy="24" r="4.5" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <path d="M 63 24 L 69 24" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="450" cy="24" r="4.5" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <path d="M 447 24 L 453 24" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="66" cy="108" r="4.5" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <path d="M 63 108 L 69 108" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="450" cy="108" r="4.5" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <path d="M 447 108 L 453 108" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="498" cy="66" r="4.5" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
          <path d="M 495 66 L 501 66" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.8" strokeOpacity="0.7" />
        </g>
        <g id="te-frontface">
          <path d="M 620.4 169.6 L 1070.7 388.0 L 1070.7 828.0 L 620.4 609.6 Z" fill="var(--te-glass,rgba(185,174,156,0.05))" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M 631.7 188.1 L 1059.5 395.5 L 1059.5 809.5 L 631.7 602.1 Z" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.7" strokeOpacity="0.45" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="1050.0" cy="435.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="237.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="1050.0" cy="497.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="299.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="1050.0" cy="559.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="361.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="1050.0" cy="621.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="423.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="1050.0" cy="683.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="485.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="1050.0" cy="745.9" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <circle cx="641.2" cy="547.7" r="3.2" fill="none" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" strokeOpacity="0.85" />
          <g transform="matrix(0.8660 0.4200 0 1 920.1 710.9)">
            <rect x="0" y="0" width="132" height="26" fill="var(--te-face,#15161A)" stroke="var(--te-line,#B9AE9C)" strokeWidth="0.9" />
            <text x="66" y="17" fontSize="11" fill="var(--te-line,#B9AE9C)" fillOpacity="0.85" letterSpacing="2" textAnchor="middle">
              TYPE ZT-5
            </text>
          </g>
        </g>
        <g transform="matrix(0.8660 0.4200 0 1 896.9 467.8)">
          <circle r="157" fill="none" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.0" />
        </g>
        <g transform="matrix(0.8660 0.4200 0 1 888.9 471.8)" id="te-chamber">
          <circle r="150" fill="url(#te-lg-flange)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.9" />
          <circle r="150" fill="url(#te-rg-sheen)" />
          <circle r="143.5" fill="none" stroke="url(#te-lg-bezel)" strokeWidth="13" />
          <path d="M122.50 0.00L146.50 0.00M122.43 4.28L146.41 5.11M122.20 8.55L146.14 10.22M121.83 12.80L145.70 15.31M121.31 17.05L145.07 20.39M120.64 21.27L144.27 25.44M119.82 25.47L143.30 30.46M118.86 29.64L142.15 35.44M117.75 33.77L140.82 40.38M116.50 37.85L139.33 45.27M115.11 41.90L137.66 50.11M113.58 45.89L135.83 54.88M111.91 49.83L133.83 59.59M110.10 53.70L131.67 64.22M108.16 57.51L129.35 68.78M106.09 61.25L126.87 73.25M103.89 64.92L124.24 77.63M101.56 68.50L121.45 81.92M99.10 72.00L118.52 86.11M96.53 75.42L115.44 90.19M93.84 78.74L112.23 94.17M91.04 81.97L108.87 98.03M88.12 85.10L105.38 101.77M85.10 88.12L101.77 105.38M81.97 91.04L98.03 108.87M78.74 93.84L94.17 112.23M75.42 96.53L90.19 115.44M72.00 99.10L86.11 118.52M68.50 101.56L81.92 121.45M64.92 103.89L77.63 124.24M61.25 106.09L73.25 126.87M57.51 108.16L68.78 129.35M53.70 110.10L64.22 131.67M49.83 111.91L59.59 133.83M45.89 113.58L54.88 135.83M41.90 115.11L50.11 137.66M37.85 116.50L45.27 139.33M33.77 117.75L40.38 140.82M29.64 118.86L35.44 142.15M25.47 119.82L30.46 143.30M21.27 120.64L25.44 144.27M17.05 121.31L20.39 145.07M12.80 121.83L15.31 145.70M8.55 122.20L10.22 146.14M4.28 122.43L5.11 146.41M0.00 122.50L0.00 146.50M-4.28 122.43L-5.11 146.41M-8.55 122.20L-10.22 146.14M-12.80 121.83L-15.31 145.70M-17.05 121.31L-20.39 145.07M-21.27 120.64L-25.44 144.27M-25.47 119.82L-30.46 143.30M-29.64 118.86L-35.44 142.15M-33.77 117.75L-40.38 140.82M-37.85 116.50L-45.27 139.33M-41.90 115.11L-50.11 137.66M-45.89 113.58L-54.88 135.83M-49.83 111.91L-59.59 133.83M-53.70 110.10L-64.22 131.67M-57.51 108.16L-68.78 129.35M-61.25 106.09L-73.25 126.87M-64.92 103.89L-77.63 124.24M-68.50 101.56L-81.92 121.45M-72.00 99.10L-86.11 118.52M-75.42 96.53L-90.19 115.44M-78.74 93.84L-94.17 112.23M-81.97 91.04L-98.03 108.87M-85.10 88.12L-101.77 105.38M-88.12 85.10L-105.38 101.77M-91.04 81.97L-108.87 98.03M-93.84 78.74L-112.23 94.17M-96.53 75.42L-115.44 90.19M-99.10 72.00L-118.52 86.11M-101.56 68.50L-121.45 81.92M-103.89 64.92L-124.24 77.63M-106.09 61.25L-126.87 73.25M-108.16 57.51L-129.35 68.78M-110.10 53.70L-131.67 64.22M-111.91 49.83L-133.83 59.59M-113.58 45.89L-135.83 54.88M-115.11 41.90L-137.66 50.11M-116.50 37.85L-139.33 45.27M-117.75 33.77L-140.82 40.38M-118.86 29.64L-142.15 35.44M-119.82 25.47L-143.30 30.46M-120.64 21.27L-144.27 25.44M-121.31 17.05L-145.07 20.39M-121.83 12.80L-145.70 15.31M-122.20 8.55L-146.14 10.22M-122.43 4.28L-146.41 5.11M-122.50 0.00L-146.50 0.00M-122.43 -4.28L-146.41 -5.11M-122.20 -8.55L-146.14 -10.22M-121.83 -12.80L-145.70 -15.31M-121.31 -17.05L-145.07 -20.39M-120.64 -21.27L-144.27 -25.44M-119.82 -25.47L-143.30 -30.46M-118.86 -29.64L-142.15 -35.44M-117.75 -33.77L-140.82 -40.38M-116.50 -37.85L-139.33 -45.27M-115.11 -41.90L-137.66 -50.11M-113.58 -45.89L-135.83 -54.88M-111.91 -49.83L-133.83 -59.59M-110.10 -53.70L-131.67 -64.22M-108.16 -57.51L-129.35 -68.78M-106.09 -61.25L-126.87 -73.25M-103.89 -64.92L-124.24 -77.63M-101.56 -68.50L-121.45 -81.92M-99.10 -72.00L-118.52 -86.11M-96.53 -75.42L-115.44 -90.19M-93.84 -78.74L-112.23 -94.17M-91.04 -81.97L-108.87 -98.03M-88.12 -85.10L-105.38 -101.77M-85.10 -88.12L-101.77 -105.38M-81.97 -91.04L-98.03 -108.87M-78.74 -93.84L-94.17 -112.23M-75.42 -96.53L-90.19 -115.44M-72.00 -99.10L-86.11 -118.52M-68.50 -101.56L-81.92 -121.45M-64.92 -103.89L-77.63 -124.24M-61.25 -106.09L-73.25 -126.87M-57.51 -108.16L-68.78 -129.35M-53.70 -110.10L-64.22 -131.67M-49.83 -111.91L-59.59 -133.83M-45.89 -113.58L-54.88 -135.83M-41.90 -115.11L-50.11 -137.66M-37.85 -116.50L-45.27 -139.33M-33.77 -117.75L-40.38 -140.82M-29.64 -118.86L-35.44 -142.15M-25.47 -119.82L-30.46 -143.30M-21.27 -120.64L-25.44 -144.27M-17.05 -121.31L-20.39 -145.07M-12.80 -121.83L-15.31 -145.70M-8.55 -122.20L-10.22 -146.14M-4.28 -122.43L-5.11 -146.41M-0.00 -122.50L-0.00 -146.50M4.28 -122.43L5.11 -146.41M8.55 -122.20L10.22 -146.14M12.80 -121.83L15.31 -145.70M17.05 -121.31L20.39 -145.07M21.27 -120.64L25.44 -144.27M25.47 -119.82L30.46 -143.30M29.64 -118.86L35.44 -142.15M33.77 -117.75L40.38 -140.82M37.85 -116.50L45.27 -139.33M41.90 -115.11L50.11 -137.66M45.89 -113.58L54.88 -135.83M49.83 -111.91L59.59 -133.83M53.70 -110.10L64.22 -131.67M57.51 -108.16L68.78 -129.35M61.25 -106.09L73.25 -126.87M64.92 -103.89L77.63 -124.24M68.50 -101.56L81.92 -121.45M72.00 -99.10L86.11 -118.52M75.42 -96.53L90.19 -115.44M78.74 -93.84L94.17 -112.23M81.97 -91.04L98.03 -108.87M85.10 -88.12L101.77 -105.38M88.12 -85.10L105.38 -101.77M91.04 -81.97L108.87 -98.03M93.84 -78.74L112.23 -94.17M96.53 -75.42L115.44 -90.19M99.10 -72.00L118.52 -86.11M101.56 -68.50L121.45 -81.92M103.89 -64.92L124.24 -77.63M106.09 -61.25L126.87 -73.25M108.16 -57.51L129.35 -68.78M110.10 -53.70L131.67 -64.22M111.91 -49.83L133.83 -59.59M113.58 -45.89L135.83 -54.88M115.11 -41.90L137.66 -50.11M116.50 -37.85L139.33 -45.27M117.75 -33.77L140.82 -40.38M118.86 -29.64L142.15 -35.44M119.82 -25.47L143.30 -30.46M120.64 -21.27L144.27 -25.44M121.31 -17.05L145.07 -20.39M121.83 -12.80L145.70 -15.31M122.20 -8.55L146.14 -10.22M122.43 -4.28L146.41 -5.11" stroke="var(--te-hi,#FFFFFF)" strokeOpacity="0.10" strokeWidth="0.5" fill="none" />
          <circle r="147" fill="none" stroke="var(--te-hi,rgba(235,227,210,0.85))" strokeWidth="0.7" strokeOpacity="0.5" />
          <circle r="122" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle r="126" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle r="130" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle r="134" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle r="138" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle r="142" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.4" strokeOpacity="0.4" />
          <circle cx="131.4" cy="35.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 128.2 35.2 L 134.6 35.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(60 131.4 35.2)" />
          <circle cx="96.2" cy="96.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 93.0 96.2 L 99.4 96.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(90 96.2 96.2)" />
          <circle cx="35.2" cy="131.4" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 32.0 131.4 L 38.4 131.4" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(120 35.2 131.4)" />
          <circle cx="-35.2" cy="131.4" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -38.4 131.4 L -32.0 131.4" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(150 -35.2 131.4)" />
          <circle cx="-96.2" cy="96.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -99.4 96.2 L -93.0 96.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(180 -96.2 96.2)" />
          <circle cx="-131.4" cy="35.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -134.6 35.2 L -128.2 35.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(210 -131.4 35.2)" />
          <circle cx="-131.4" cy="-35.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -134.6 -35.2 L -128.2 -35.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(240 -131.4 -35.2)" />
          <circle cx="-96.2" cy="-96.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -99.4 -96.2 L -93.0 -96.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(270 -96.2 -96.2)" />
          <circle cx="-35.2" cy="-131.4" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M -38.4 -131.4 L -32.0 -131.4" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(300 -35.2 -131.4)" />
          <circle cx="35.2" cy="-131.4" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 32.0 -131.4 L 38.4 -131.4" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(330 35.2 -131.4)" />
          <circle cx="96.2" cy="-96.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 93.0 -96.2 L 99.4 -96.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(360 96.2 -96.2)" />
          <circle cx="131.4" cy="-35.2" r="5.4" fill="var(--te-m0,#191B1F)" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.9" />
          <path d="M 128.2 -35.2 L 134.6 -35.2" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.8" transform="rotate(390 131.4 -35.2)" />
          <circle r="118" fill="none" stroke="var(--te-hi,rgba(235,227,210,0.85))" strokeWidth="1.3" />
          <circle r="114" fill="none" stroke="var(--te-shadow,rgba(0,0,0,0.55))" strokeWidth="1.6" />
          <circle r="104" fill="url(#te-rg-plate)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
          <circle r="104" fill="url(#te-rg-plate-sheen)" />
          <circle r="102.6" fill="none" stroke="var(--te-hi,#FFFFFF)" strokeOpacity="0.28" strokeWidth="0.7" />
          <g className="te-chamber-brush">
            <path d="M70.50 0.00L82.00 0.00M70.44 2.95L81.93 3.43M70.25 5.90L81.71 6.86M69.94 8.84L81.35 10.28M69.51 11.76L80.85 13.68M68.96 14.66L80.21 17.05M68.29 17.53L79.42 20.39M67.49 20.38L78.50 23.70M66.58 23.19L77.44 26.97M65.55 25.95L76.24 30.19M64.40 28.67L74.91 33.35M63.15 31.35L73.45 36.46M61.78 33.96L71.86 39.50M60.30 36.52L70.14 42.48M58.72 39.01L68.30 45.38M57.04 41.44L66.34 48.20M55.25 43.79L64.26 50.93M53.37 46.07L62.07 53.58M51.39 48.26L59.78 56.13M49.33 50.37L57.37 58.59M47.17 52.39L54.87 60.94M44.94 54.32L52.27 63.18M42.62 56.16L49.58 65.32M40.24 57.89L46.80 67.33M37.78 59.53L43.94 69.23M35.25 61.05L41.00 71.01M32.66 62.48L37.99 72.67M30.02 63.79L34.91 74.20M27.32 64.99L31.78 75.59M24.57 66.08L28.58 76.86M21.79 67.05L25.34 77.99M18.96 67.90L22.05 78.98M16.10 68.64L18.72 79.83M13.21 69.25L15.37 80.55M10.30 69.74L11.98 81.12M7.37 70.11L8.57 81.55M4.43 70.36L5.15 81.84M1.48 70.48L1.72 81.98M-1.48 70.48L-1.72 81.98M-4.43 70.36L-5.15 81.84M-7.37 70.11L-8.57 81.55M-10.30 69.74L-11.98 81.12M-13.21 69.25L-15.37 80.55M-16.10 68.64L-18.72 79.83M-18.96 67.90L-22.05 78.98M-21.79 67.05L-25.34 77.99M-24.57 66.08L-28.58 76.86M-27.32 64.99L-31.78 75.59M-30.02 63.79L-34.91 74.20M-32.66 62.48L-37.99 72.67M-35.25 61.05L-41.00 71.01M-37.78 59.53L-43.94 69.23M-40.24 57.89L-46.80 67.33M-42.62 56.16L-49.58 65.32M-44.94 54.32L-52.27 63.18M-47.17 52.39L-54.87 60.94M-49.33 50.37L-57.37 58.59M-51.39 48.26L-59.78 56.13M-53.37 46.07L-62.07 53.58M-55.25 43.79L-64.26 50.93M-57.04 41.44L-66.34 48.20M-58.72 39.01L-68.30 45.38M-60.30 36.52L-70.14 42.48M-61.78 33.96L-71.86 39.50M-63.15 31.35L-73.45 36.46M-64.40 28.67L-74.91 33.35M-65.55 25.95L-76.24 30.19M-66.58 23.19L-77.44 26.97M-67.49 20.38L-78.50 23.70M-68.29 17.53L-79.42 20.39M-68.96 14.66L-80.21 17.05M-69.51 11.76L-80.85 13.68M-69.94 8.84L-81.35 10.28M-70.25 5.90L-81.71 6.86M-70.44 2.95L-81.93 3.43M-70.50 0.00L-82.00 0.00M-70.44 -2.95L-81.93 -3.43M-70.25 -5.90L-81.71 -6.86M-69.94 -8.84L-81.35 -10.28M-69.51 -11.76L-80.85 -13.68M-68.96 -14.66L-80.21 -17.05M-68.29 -17.53L-79.42 -20.39M-67.49 -20.38L-78.50 -23.70M-66.58 -23.19L-77.44 -26.97M-65.55 -25.95L-76.24 -30.19M-64.40 -28.67L-74.91 -33.35M-63.15 -31.35L-73.45 -36.46M-61.78 -33.96L-71.86 -39.50M-60.30 -36.52L-70.14 -42.48M-58.72 -39.01L-68.30 -45.38M-57.04 -41.44L-66.34 -48.20M-55.25 -43.79L-64.26 -50.93M-53.37 -46.07L-62.07 -53.58M-51.39 -48.26L-59.78 -56.13M-49.33 -50.37L-57.37 -58.59M-47.17 -52.39L-54.87 -60.94M-44.94 -54.32L-52.27 -63.18M-42.62 -56.16L-49.58 -65.32M-40.24 -57.89L-46.80 -67.33M-37.78 -59.53L-43.94 -69.23M-35.25 -61.05L-41.00 -71.01M-32.66 -62.48L-37.99 -72.67M-30.02 -63.79L-34.91 -74.20M-27.32 -64.99L-31.78 -75.59M-24.57 -66.08L-28.58 -76.86M-21.79 -67.05L-25.34 -77.99M-18.96 -67.90L-22.05 -78.98M-16.10 -68.64L-18.72 -79.83M-13.21 -69.25L-15.37 -80.55M-10.30 -69.74L-11.98 -81.12M-7.37 -70.11L-8.57 -81.55M-4.43 -70.36L-5.15 -81.84M-1.48 -70.48L-1.72 -81.98M1.48 -70.48L1.72 -81.98M4.43 -70.36L5.15 -81.84M7.37 -70.11L8.57 -81.55M10.30 -69.74L11.98 -81.12M13.21 -69.25L15.37 -80.55M16.10 -68.64L18.72 -79.83M18.96 -67.90L22.05 -78.98M21.79 -67.05L25.34 -77.99M24.57 -66.08L28.58 -76.86M27.32 -64.99L31.78 -75.59M30.02 -63.79L34.91 -74.20M32.66 -62.48L37.99 -72.67M35.25 -61.05L41.00 -71.01M37.78 -59.53L43.94 -69.23M40.24 -57.89L46.80 -67.33M42.62 -56.16L49.58 -65.32M44.94 -54.32L52.27 -63.18M47.17 -52.39L54.87 -60.94M49.33 -50.37L57.37 -58.59M51.39 -48.26L59.78 -56.13M53.37 -46.07L62.07 -53.58M55.25 -43.79L64.26 -50.93M57.04 -41.44L66.34 -48.20M58.72 -39.01L68.30 -45.38M60.30 -36.52L70.14 -42.48M61.78 -33.96L71.86 -39.50M63.15 -31.35L73.45 -36.46M64.40 -28.67L74.91 -33.35M65.55 -25.95L76.24 -30.19M66.58 -23.19L77.44 -26.97M67.49 -20.38L78.50 -23.70M68.29 -17.53L79.42 -20.39M68.96 -14.66L80.21 -17.05M69.51 -11.76L80.85 -13.68M69.94 -8.84L81.35 -10.28M70.25 -5.90L81.71 -6.86M70.44 -2.95L81.93 -3.43" stroke="var(--te-engrave,#9A9284)" strokeOpacity="0.22" strokeWidth="0.45" fill="none" />
            <path d="M90.50 0.00L100.00 0.00M90.06 8.87L99.52 9.80M88.76 17.66L98.08 19.51M86.60 26.27L95.69 29.03M83.61 34.63L92.39 38.27M79.81 42.66L88.19 47.14M75.25 50.28L83.15 55.56M69.96 57.41L77.30 63.44M63.99 63.99L70.71 70.71M57.41 69.96L63.44 77.30M50.28 75.25L55.56 83.15M42.66 79.81L47.14 88.19M34.63 83.61L38.27 92.39M26.27 86.60L29.03 95.69M17.66 88.76L19.51 98.08M8.87 90.06L9.80 99.52M0.00 90.50L0.00 100.00M-8.87 90.06L-9.80 99.52M-17.66 88.76L-19.51 98.08M-26.27 86.60L-29.03 95.69M-34.63 83.61L-38.27 92.39M-42.66 79.81L-47.14 88.19M-50.28 75.25L-55.56 83.15M-57.41 69.96L-63.44 77.30M-63.99 63.99L-70.71 70.71M-69.96 57.41L-77.30 63.44M-75.25 50.28L-83.15 55.56M-79.81 42.66L-88.19 47.14M-83.61 34.63L-92.39 38.27M-86.60 26.27L-95.69 29.03M-88.76 17.66L-98.08 19.51M-90.06 8.87L-99.52 9.80M-90.50 0.00L-100.00 0.00M-90.06 -8.87L-99.52 -9.80M-88.76 -17.66L-98.08 -19.51M-86.60 -26.27L-95.69 -29.03M-83.61 -34.63L-92.39 -38.27M-79.81 -42.66L-88.19 -47.14M-75.25 -50.28L-83.15 -55.56M-69.96 -57.41L-77.30 -63.44M-63.99 -63.99L-70.71 -70.71M-57.41 -69.96L-63.44 -77.30M-50.28 -75.25L-55.56 -83.15M-42.66 -79.81L-47.14 -88.19M-34.63 -83.61L-38.27 -92.39M-26.27 -86.60L-29.03 -95.69M-17.66 -88.76L-19.51 -98.08M-8.87 -90.06L-9.80 -99.52M-0.00 -90.50L-0.00 -100.00M8.87 -90.06L9.80 -99.52M17.66 -88.76L19.51 -98.08M26.27 -86.60L29.03 -95.69M34.63 -83.61L38.27 -92.39M42.66 -79.81L47.14 -88.19M50.28 -75.25L55.56 -83.15M57.41 -69.96L63.44 -77.30M63.99 -63.99L70.71 -70.71M69.96 -57.41L77.30 -63.44M75.25 -50.28L83.15 -55.56M79.81 -42.66L88.19 -47.14M83.61 -34.63L92.39 -38.27M86.60 -26.27L95.69 -29.03M88.76 -17.66L98.08 -19.51M90.06 -8.87L99.52 -9.80" stroke="var(--te-engrave,#9A9284)" strokeOpacity="0.3" strokeWidth="0.5" fill="none" />
          </g>
          <circle r="101" fill="none" stroke="var(--te-shadow,rgba(0,0,0,0.55))" strokeWidth="1.2" />
          <text fontSize="15.5" fill="var(--te-engrave,#9A9284)" letterSpacing="3.2" fontWeight="500">
            <textPath href="#te-arc-top" startOffset="50%" textAnchor="middle">
              EVALUATION CHAMBER
            </textPath>
          </text>
          <circle cx="-80.8" cy="-29.4" r="2.2" fill="var(--te-engrave,#9A9284)" />
          <circle cx="80.8" cy="-29.4" r="2.2" fill="var(--te-engrave,#9A9284)" />
          <circle r="52" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.35" strokeOpacity="0.5" />
          <circle r="56" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.35" strokeOpacity="0.5" />
          <circle r="60" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.35" strokeOpacity="0.5" />
          <circle r="64" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.35" strokeOpacity="0.5" />
          <circle r="68" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="0.35" strokeOpacity="0.5" />
          <g id="te-logo">
            <path d="M 0 -30 L 25 -18 L 25 4 Q 25 22 0 31 Q -25 22 -25 4 L -25 -18 Z M 0 -12 A 8 8 0 1 1 -0.1 -12 Z M -3 -6 L 3 -6 L 2 8 L -2 8 Z" transform="translate(0 1.4)" fill="none" stroke="var(--te-hi,rgba(235,227,210,0.85))" strokeWidth="0.9" strokeOpacity="0.55" fillRule="evenodd" />
            <path d="M 0 -30 L 25 -18 L 25 4 Q 25 22 0 31 Q -25 22 -25 4 L -25 -18 Z M 0 -12 A 8 8 0 1 1 -0.1 -12 Z M -3 -6 L 3 -6 L 2 8 L -2 8 Z" fill="none" stroke="var(--te-engrave,#9A9284)" strokeWidth="1.5" strokeLinejoin="round" fillRule="evenodd" />
          </g>
          <path d="M -118.4 -43.1 A 126 126 0 0 1 96.5 -81.0" fill="none" stroke="var(--te-hi,rgba(235,227,210,0.85))" strokeWidth="10" strokeOpacity="0.22" strokeLinecap="round" />
          <g clipPath="url(#te-chamber-clip)">
            <g className="te-sweep">
              <path d="M0 0 L-124 -178.6 A218 218 0 0 1 124 -178.6 Z" fill="url(#te-lg-sweep)" />
            </g>
          </g>
        </g>
        <path d="M 1128.7 607.2 L 1275.9 678.6" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" fill="none" />
        <path d="M 1125.4 614.2 L 1272.6 685.6" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" strokeOpacity="1.0" strokeLinecap="round" fill="none" />
        <path d="M 1127.0 610.7 L 1274.3 682.1" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="0.6" strokeOpacity="0.5" strokeLinecap="round" fill="none" strokeDasharray="3 6" className="te-outshaft" />
        <g id="te-stamp">
          <path d="M 1277.7 671.4 L 1397.2 729.3 L 1286.4 783.1 L 1166.9 725.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1166.9 725.1 L 1286.4 783.1 L 1286.4 819.1 L 1166.9 761.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1397.2 729.3 L 1286.4 783.1 L 1286.4 819.1 L 1397.2 765.3 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1250.0 563.2 L 1265.6 570.8 L 1220.6 592.6 L 1205.0 585.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1205.0 585.1 L 1220.6 592.6 L 1220.6 722.6 L 1205.0 715.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1265.6 570.8 L 1220.6 592.6 L 1220.6 722.6 L 1265.6 700.8 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1338.4 606.1 L 1353.9 613.6 L 1308.9 635.5 L 1293.3 627.9 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1293.3 627.9 L 1308.9 635.5 L 1308.9 765.5 L 1293.3 757.9 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1353.9 613.6 L 1308.9 635.5 L 1308.9 765.5 L 1353.9 743.6 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.2" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <g className="te-ram">
            <path d="M 1293.3 592.4 L 1355.7 622.6 L 1265.6 666.3 L 1203.3 636.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1203.3 636.1 L 1265.6 666.3 L 1265.6 734.3 L 1203.3 704.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1355.7 622.6 L 1265.6 666.3 L 1265.6 734.3 L 1355.7 690.6 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1248.3 533.0 L 1362.6 588.5 L 1310.6 613.7 L 1196.3 558.2 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.3" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1196.3 558.2 L 1310.6 613.7 L 1310.6 639.7 L 1196.3 584.2 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.3" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 1362.6 588.5 L 1310.6 613.7 L 1310.6 639.7 L 1362.6 614.5 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.3" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
            <g className="te-tk-gate te-tk-gate-allow">
              <g transform="matrix(0.8660 0.4200 0 1 1210.2 651.4)">
                <rect x="0" y="0" width="62" height="40" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" />
                <rect x="4" y="4" width="54" height="32" fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="0.7" />
                <text x="31" y="25" fontSize="11.5" fill="var(--te-accent,#FF5C1A)" letterSpacing="1.2" textAnchor="middle" fontWeight="bold">
                  ALLOW
                </text>
              </g>
            </g>
            <g className="te-tk-gate te-tk-gate-step">
              <g transform="matrix(0.8660 0.4200 0 1 1210.2 651.4)">
                <rect x="0" y="0" width="62" height="40" fill="var(--te-face,#15161A)" stroke="var(--te-amber,#D98A1F)" strokeWidth="1.5" />
                <rect x="4" y="4" width="54" height="32" fill="none" stroke="var(--te-amber,#D98A1F)" strokeWidth="0.7" />
                <text x="31" y="25" fontSize="9" fill="var(--te-amber,#D98A1F)" letterSpacing="0.6" textAnchor="middle" fontWeight="bold">
                  STEP-UP
                </text>
              </g>
            </g>
            <circle cx="1279.5" cy="573.3" r="6.5" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" />
            <path d="M 1279.5 568.3 L 1289.5 513.3" stroke="var(--te-accent,#FF5C1A)" strokeWidth="2.4" strokeOpacity="1.0" strokeLinecap="round" fill="none" />
            <circle cx="1289.5" cy="513.3" r="9.5" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.8" strokeOpacity="1.0" />
          </g>
          <path d="M 1386.8 737.7 L 1534.1 809.1 L 1440.5 854.5 L 1293.3 783.1 Z" fill="var(--te-face,#15161A)" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.5" strokeOpacity="1.0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1386.8 729.7 L 1534.1 801.1" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.0" strokeOpacity="0.8" strokeLinecap="round" fill="none" />
          <path d="M 1293.3 775.1 L 1440.5 846.5" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.0" strokeOpacity="0.8" strokeLinecap="round" fill="none" />
          <path d="M 1534.1 801.1 L 1534.1 809.1" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.0" strokeOpacity="0.8" strokeLinecap="round" fill="none" />
          <path d="M 1440.5 846.5 L 1440.5 854.5" stroke="var(--te-accent,#FF5C1A)" strokeWidth="1.0" strokeOpacity="0.8" strokeLinecap="round" fill="none" />
          <g className="te-tk-gate te-tk-gate-allow">
            <g className="te-tk">
              <g transform="matrix(0.8660 0.4200 -0.8660 0.4200 1414.6 796.5)">
                <rect x="-60" y="-36" width="120" height="72" rx="7" fill="var(--te-paper,#E7DCC6)" stroke="var(--te-ink,#3A362E)" strokeWidth="1.0" />
                <path d="M -44 -36 L -44 36" stroke="var(--te-ink,#3A362E)" strokeWidth="0.8" strokeDasharray="3 5" strokeOpacity="0.6" />
                <g transform="rotate(-8)">
                  <rect x="-38" y="-19" width="86" height="38" rx="5" fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="2.2" />
                  <rect x="-34" y="-15" width="78" height="30" rx="4" fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="0.8" />
                  <text x="5" y="6" fontSize="16" fill="var(--te-accent,#FF5C1A)" letterSpacing="2" textAnchor="middle" fontWeight="bold">
                    ALLOW
                  </text>
                </g>
              </g>
            </g>
          </g>
          <g className="te-tk-gate te-tk-gate-step">
            <g className="te-tk">
              <g transform="matrix(0.8660 0.4200 -0.8660 0.4200 1414.6 796.5)">
                <rect x="-60" y="-36" width="120" height="72" rx="7" fill="var(--te-paper,#E7DCC6)" stroke="var(--te-ink,#3A362E)" strokeWidth="1.0" />
                <path d="M -44 -36 L -44 36" stroke="var(--te-ink,#3A362E)" strokeWidth="0.8" strokeDasharray="3 5" strokeOpacity="0.6" />
                <g transform="rotate(-8)">
                  <rect x="-38" y="-19" width="86" height="38" rx="5" fill="none" stroke="var(--te-amber,#D98A1F)" strokeWidth="2.2" />
                  <rect x="-34" y="-15" width="78" height="30" rx="4" fill="none" stroke="var(--te-amber,#D98A1F)" strokeWidth="0.8" />
                  <text x="5" y="6" fontSize="13" fill="var(--te-amber,#D98A1F)" letterSpacing="2" textAnchor="middle" fontWeight="bold">
                    STEP-UP
                  </text>
                </g>
              </g>
            </g>
          </g>
        </g>
        <path d="M 30 48 L 30 30 L 48 30" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.1" fill="none" />
        <path d="M 1650 48 L 1650 30 L 1632 30" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.1" fill="none" />
        <path d="M 30 912 L 30 930 L 48 930" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.1" fill="none" />
        <path d="M 1650 912 L 1650 930 L 1632 930" stroke="var(--te-dim,rgba(185,174,156,0.38))" strokeWidth="1.1" fill="none" />
        <rect x="162.4" y="41.8631703201865" width="123.6" height="33" fill="var(--te-bg,#0E0F11)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
        <text x="175.4" y="64.9" fontSize="17" fill="var(--te-line,#B9AE9C)" fillOpacity="0.95" letterSpacing="2.5" textAnchor="start" fontWeight="normal">
          IDENTITY
        </text>
        <path d="M 286.0 58.9 L 318.3 76.0" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.75" strokeLinecap="round" fill="none" strokeDasharray="5 6" />
        <rect x="226.8" y="119.26213936495782" width="99.19999999999999" height="33" fill="var(--te-bg,#0E0F11)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
        <text x="239.8" y="142.3" fontSize="17" fill="var(--te-line,#B9AE9C)" fillOpacity="0.95" letterSpacing="2.5" textAnchor="start" fontWeight="normal">
          DEVICE
        </text>
        <path d="M 326.0 136.3 L 358.3 153.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.75" strokeLinecap="round" fill="none" strokeDasharray="5 6" />
        <rect x="261.0" y="196.9315723395822" width="87.0" height="33" fill="var(--te-bg,#0E0F11)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
        <text x="274.0" y="219.9" fontSize="17" fill="var(--te-line,#B9AE9C)" fillOpacity="0.95" letterSpacing="2.5" textAnchor="start" fontWeight="normal">
          PLACE
        </text>
        <path d="M 348.0 213.9 L 380.3 231.0" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.75" strokeLinecap="round" fill="none" strokeDasharray="5 6" />
        <rect x="293.2" y="271.63105686196786" width="74.8" height="33" fill="var(--te-bg,#0E0F11)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
        <text x="306.2" y="294.6" fontSize="17" fill="var(--te-line,#B9AE9C)" fillOpacity="0.95" letterSpacing="2.5" textAnchor="start" fontWeight="normal">
          TIME
        </text>
        <path d="M 368.0 288.6 L 400.3 305.7" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.75" strokeLinecap="round" fill="none" strokeDasharray="5 6" />
        <rect x="313.2" y="351.33054138435364" width="74.8" height="33" fill="var(--te-bg,#0E0F11)" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.1" />
        <text x="326.2" y="374.3" fontSize="17" fill="var(--te-line,#B9AE9C)" fillOpacity="0.95" letterSpacing="2.5" textAnchor="start" fontWeight="normal">
          RISK
        </text>
        <path d="M 388.0 368.3 L 420.3 385.4" stroke="var(--te-line,#B9AE9C)" strokeWidth="1.0" strokeOpacity="0.75" strokeLinecap="round" fill="none" strokeDasharray="5 6" />
        <g className="te-pulses">
          <path d="M 429.0 118.2 L 649.0 224.9 L 759.0 292.2" className="te-pulse te-pulse-1 " fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
          <path d="M 469.0 195.6 L 649.0 282.9 L 830.9 385.1" className="te-pulse te-pulse-2 " fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
          <path d="M 491.0 273.2 L 649.0 349.9 L 773.7 424.3" className="te-pulse te-pulse-3 " fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
          <path d="M 511.0 347.9 L 649.0 414.9 L 741.7 473.8" className="te-pulse te-pulse-4 " fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
          <path d="M 531.0 427.6 L 649.0 484.9 L 728.7 537.5" className="te-pulse te-pulse-5 te-pulse-gate-allow" fill="none" stroke="var(--te-accent,#FF5C1A)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
          <path d="M 531.0 427.6 L 649.0 484.9 L 728.7 537.5" className="te-pulse te-pulse-5 te-pulse-gate-step" fill="none" stroke="var(--te-amber,#D98A1F)" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="12 2000" />
        </g>
      </svg>
    </div>
  );
}
