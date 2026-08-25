import "./mfaphotos.css";

/* ============================================================
   MfaPhotos — the photographed half of the MFA page.

   Four of the six factors are physical objects. Drawn as line icons
   they were the flattest surface on the site; photographed they are
   the same argument the endpoint-controls hero makes — a drawn token
   frame with a real thing inside it.

   ▸ THE PHONE IS A COMPOSITE, NOT A PICTURE OF A SCREENSHOT ◂

   phone-hand.webp ships with a blank white screen precisely so the
   InstaSafe Authenticator can be built over it in live markup. The
   screen quad was MEASURED off the asset, not eyeballed: a canvas
   pass read the white run on every row of the 1200x800 source and
   the straight parts of the edges were fitted from it.

     left edge   455 at y=216  ->  473 at y=552
     right edge  744 at y=216  ->  766 at y=552

   Both edges lean right by 0.0529 px per px of descent and the top
   and bottom edges stay level, which is a SKEW, not a rotation — the
   phone is tilted in depth, not turned in the plane. Fitting it as a
   rotation put the composite 15px out at the top corners. So:

     unskewed rect   x 464..755   y 45..725   (291 x 680)
     transform       skewX(3.03deg) about its own centre
     corner radius   ~48 source px = 16% / 6.8%

   Expressed as percentages of the WHOLE image, those numbers never
   change — which is what lets one overlay serve both crops. The crop
   moves the image inside its frame; the screen box travels with it.

   ▸ WHY THE OVERLAY IS DECORATIVE ◂
   The <img> carries the alt text, because the photograph is the
   content. The composited UI is a second rendering of words the page
   already says in real type, so it is aria-hidden — a screen reader
   should not have to listen to a mock phone.
   ============================================================ */

/* Percentages of the full 1200x800 source. Do not "tidy" these. */
const SCREEN = {
  left: "38.667%",
  top: "5.625%",
  width: "24.25%",
  height: "85%",
} as const;

/* Each crop is a window onto the source, given as the region it shows.
   `frame` is what the image has to be scaled and offset to so that the
   region lands exactly on the container box. */
/* `u` is the screen's own width as a fraction of the outer box's, so
   the UI can be sized in one unit that means "1% of the screen".
   Container query units resolved wrong here — the screen is a
   percentage-sized, skewed, absolutely positioned box and `cqw` came
   back at 58% of the real width — so the unit is derived instead:
   u = SCREEN.width x frame width. Arithmetic, not a query. */
type Crop = "hero" | "portrait" | "band";
const CROPS: Record<Crop, { ratio: string; w: string; x: string; y: string; u: number }> = {
  /* THE HERO CROP KEEPS THE TOP OF THE PHONE, WITH AIR ABOVE IT.
     The first version started at the phone's own top edge (source y 40)
     so the device read as sliced off by the card. This one starts at
     y 0, which keeps the 40px of ground above the handset: at display
     size that is a visible margin, and the phone reads as a photographed
     object sitting in the frame rather than as a cropped screenshot.
     Source x 340..880 / y 0..500. */
  hero: { ratio: "540 / 500", w: "222.222%", x: "-62.963%", y: "0%", u: 0.538889 },
  /* the whole device, for anywhere with the height for it:
     source x 360..860 / y 0..800 */
  portrait: { ratio: "500 / 800", w: "240%", x: "-72%", y: "0%", u: 0.582 },
  /* the method card top: 16:10 centred on the request itself.
     Everything here was measured in place rather than guessed. The
     request card sits at source x 464..735 / y 112..278 and the
     "waiting" line ends at 304; the status bar ends at 71 and the
     history divider starts at 322. The window is x 417..801 /
     y 74..314 — wide enough to keep bezel and fingers on both sides,
     and bounded so it cuts BETWEEN elements. Two earlier windows
     halved the clock at the top and a history row at the bottom,
     which reads as a broken screenshot rather than as a crop. */
  band: { ratio: "384 / 240", w: "312.5%", x: "-108.594%", y: "-30.833%", u: 0.757813 },
};

export function PhonePush({ crop = "hero", eager = false }: { crop?: Crop; eager?: boolean }) {
  const c = CROPS[crop];
  return (
    <div
      className={`mfp mfp--${crop}`}
      style={{
        ["--mfp-ratio" as string]: c.ratio,
        ["--mfp-w" as string]: c.w,
        ["--mfp-x" as string]: c.x,
        ["--mfp-y" as string]: c.y,
        ["--mfp-u" as string]: c.u,
      }}
    >
      <div className="mfp-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/phone-hand.webp"
          alt="A hand holding a phone showing an InstaSafe Authenticator sign-in request"
          width={1200}
          height={800}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
        />

        {/* EVERY ELEMENT IN HERE IS A CLASSED SPAN, and that is not
            fussiness. The first build used bare <b> and <i>, and the
            card this drops into styles both — `.mfah-verify b` won on
            source order and set the phone's headline to the page's body
            size. A composited screen has to be immune to whatever
            surface it is composited onto. */}
        <div className="mfp-screen" style={SCREEN} aria-hidden="true">
          <span className="mfp-status">
            <span className="mfp-clock">08:42</span>
            <span className="mfp-pill" />
          </span>
          <span className="mfp-appbar">
            {/* the mark scales with the screen, so it is the raw asset
                rather than <LogoMark size={n} /> — a fixed 11px mark
                inside a box that is 182px in the hero and 133px on a
                card top is two different logos */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/instasafe-mark-color.svg" alt="" width={24} height={24} />
            <span className="mfp-appname">InstaSafe Authenticator</span>
          </span>

          <span className="mfp-push">
            <span className="mfp-kicker">Sign-in request</span>
            <span className="mfp-ask">Approve sign-in?</span>
            <span className="mfp-who">alen.j@instasafe.com</span>
            <span className="mfp-meta">Bengaluru · 08:42 IST</span>
            <span className="mfp-btns">
              <span className="mfp-btn ok">Approve</span>
              <span className="mfp-btn no">Deny</span>
            </span>
          </span>

          <span className="mfp-wait">Waiting for your response</span>

          {/* what the app looks like when it is not asking anything —
              without this the hero crop is two thirds blank white, and
              an empty screen reads as an unfinished mock rather than as
              a phone. Cropped out of the card-top band. */}
          <span className="mfp-recent">
            <span className="mfp-kicker">Earlier today</span>
            {[
              { app: "AWS Console", at: "Approved · 08:31", no: false },
              { app: "Jenkins", at: "Approved · 08:04", no: false },
              { app: "Reports DB", at: "Denied · 07:52", no: true },
            ].map((r) => (
              <span className={r.no ? "mfp-rrow no" : "mfp-rrow"} key={r.app}>
                <span className="mfp-rapp">{r.app}</span>
                <span className="mfp-rat">{r.at}</span>
              </span>
            ))}
          </span>

          <span className="mfp-home" />
        </div>
      </div>
    </div>
  );
}

/* ---------- the two objects that need no compositing ----------
   A hardware key and a thumb on a sensor are already the whole
   picture. They get the same 16:10 window and the same mounted frame
   so the three card tops read as one set rather than three photos
   that happened to land on the same page. */

type ObjProps = { className?: string };

/* ---------- and the ones that cannot be photographed ----------
   THE COLUMNS HAVE TO BALANCE, and that turned out to be an argument
   rather than a layout fix. The page's split is reachability on the
   left (TOTP, SMS, email) and assurance on the right (push, biometric,
   FIDO) — and every photographable object is on the right. Three
   photos in one column and nothing in the other left the right column
   two and a half times taller than the left.

   So the left three get a card top too, in the same frame at the same
   ratio, with their own drawn glyph inside it. The frame is identical;
   what is inside it is a photograph where a photograph is honest and a
   drawing where the factor is a protocol with nothing to photograph.
   That distinction is now visible, which is better than hidden. */
export function DrawnTop({ children }: { children: React.ReactNode }) {
  return (
    <div className="mfd">
      <span className="mfd-grid" aria-hidden="true" />
      <span className="mfd-glyph" aria-hidden="true">
        {children}
      </span>
    </div>
  );
}

export function KeyPhoto({ className }: ObjProps) {
  return (
    <div className={className ? `mfo ${className}` : "mfo"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/photos/key-fido.webp"
        alt="A USB-C hardware security key on a paper surface"
        width={1400}
        height={933}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: "52% 48%" }}
      />
    </div>
  );
}

export function ThumbPhoto({ className }: ObjProps) {
  return (
    <div className={className ? `mfo ${className}` : "mfo"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/photos/thumb-sensor.webp"
        alt="A thumb resting on the fingerprint sensor beside a laptop keyboard"
        width={889}
        height={619}
        loading="lazy"
        decoding="async"
        /* pulled left and down: the sensor and the fingertip sit at
           roughly 42% / 72% of the frame, and a centred crop put the
           empty desk in the middle of the card */
        style={{ objectPosition: "40% 74%" }}
      />
    </div>
  );
}
