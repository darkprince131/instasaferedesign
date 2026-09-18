"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSimTelemetry } from "@/lib/analytics";
import {
  ArrowClockwise,
  ArrowRight,
  BellRinging,
  ChatCircleDots,
  CheckCircle,
  CircleNotch,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  Fingerprint,
  Key,
  ShieldCheck,
  Timer,
  type Icon,
} from "@phosphor-icons/react";

import { IzMiniDesktop } from "@/components/home2/IzMiniDesktop";

/* ============================================================
   <WindowsLogin /> — the signature interactive for
   /multifactor-authentication/windows-login.

   ▸ THE LAPTOP ▸
   ONE camera, held from the first frame to the last: a straight-on
   front elevation in the drafting linework the rest of the site's
   machines are drawn in (--xl-* tokens, borrowed from
   explodedlaptop.css so this is visibly the same hand).

   There is no isometric stage and no cross-dissolve. The machine
   that is closed at the top of the scroll is the SAME machine that
   is open at the bottom — it opens in CSS 3D. `.wl-front` carries
   the perspective, `.wl-fold` is the lid hinged at its own bottom
   edge, and one scroll-written variable drives

     rotateX(-89.5deg) → rotateX(0deg)

   about `transform-origin: 50% 100%`, on a smoothstep so the fold
   tracks the hand instead of finishing in the first tenth of the
   gesture. The camera sits a little above the deck
   (perspective-origin 46%), so a lid lying flat is seen from above
   as a foreshortened slab — a closed laptop — and the same lid at 0°
   is a dead-flat front elevation with a password field that neither
   shears nor lies about where it is. The lid carries two faces: the
   screen, and a `.wl-shell` back rotated 180° behind it, each
   `backface-visibility: hidden`, so the object you look down on
   while it is shut is the outside of the lid.

   The deck is a second plane lying flat, EXACTLY as wide and as long
   as the lid — which is what makes the shut lid project onto the
   deck's own trapezoid instead of hanging fins off its corners — and
   it does not move: only the lid does.

   ▸ WHAT IS BORROWED FROM <MfaSimulator /> ▸
   That component is a monolith on the v3 dashboard tokens
   (--db-*, Tailwind, framer-motion), so nothing could be imported.
   What travels is the LOGIC and the honest interactions: the masked
   destinations, the send→arrive→enter OTP shape, the TOTP rotation
   with its linear countdown arc, the push request card carrying
   device/IP/location, the USB key that slides into a port before it
   can be tapped, and — most importantly — the press-AND-HOLD
   fingerprint where a quick tap tells you to hold. Rebuilt on .iz
   tokens, with every failure branch removed: this page is a welcome
   mat, not a test, so all six methods succeed.
   ============================================================ */

const PASSWORD = "just_a_guess";
const PHONE_MASK = "+91 ••••• 4821";
const EMAIL_MASK = "alen.j•••@instasafe.com";
const PHONE_NAME = "Pixel 8 Pro";
const TOTP_PERIOD = 30;

type MethodId = "sms" | "email" | "totp" | "push" | "hardware" | "bio";

const METHODS: { id: MethodId; label: string; sub: string; Icon: Icon; tip: string }[] = [
  { id: "sms", label: "SMS", sub: "Code to the phone", Icon: ChatCircleDots, tip: "tap the message on the phone" },
  { id: "email", label: "Email", sub: "Code to the inbox", Icon: EnvelopeSimple, tip: "tap the mail to use the code" },
  { id: "totp", label: "Authenticator", sub: "Rotating TOTP code", Icon: Timer, tip: "tap the code before it rotates" },
  { id: "push", label: "Push", sub: "Approve on the phone", Icon: BellRinging, tip: "approve it on the phone" },
  { id: "hardware", label: "Hardware key", sub: "FIDO2 · WebAuthn", Icon: Key, tip: "tap the gold disc on the key" },
  { id: "bio", label: "Biometric", sub: "Fingerprint reader", Icon: Fingerprint, tip: "press and hold the reader" },
];

/* Client-only, so SSR and the first client render agree on "------". */
function genOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

type Phase = "lock" | "verify" | "pick" | "run" | "granted" | "desktop";

/* The pointer at the end of every "now look at the other object" line.
   The phone stands BESIDE the laptop on a desktop and UNDER it on a
   phone, so the arrow has to be an element the stylesheet can turn
   rather than a character baked into the sentence. */
const arrowTo = (s: string) => (
  <>
    {s} <span className="wl-point">&rarr;</span>
  </>
);

/* The brand, as the brand. A shield is a security CONCEPT and stays
   one wherever it is used on this page; where the depicted screen
   says who is asking, it says it with the mark. White, because the
   thing it is printed on is a lit dark screen in both themes. */
function Mark() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="wl-mark"
      src="/brand/instasafe-mark-white.svg"
      alt=""
      width={16}
      height={16}
      aria-hidden="true"
    />
  );
}

/* ============================================================
   The main component
   ============================================================ */

export function WindowsLogin() {
  const secRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  /* MEASUREMENT. The ref composes with secRef on the <section> rather
     than sitting on `.wl-pin`: the section is the whole simulator, so a
     visitor who interacts anywhere in it counts as having started.
     `complete` fires at the granted phase — the moment the second factor
     actually lets them in, which is the thing this page is arguing for.
     See lib/analytics.ts. */
  const sim = useSimTelemetry<HTMLElement>("windows_login_mfa");

  /* `compact` collapses the whole scroll apparatus: phones and
     reduced-motion both get the laptop already open and every flow
     resolving on the click rather than after it. */
  const [compact, setCompact] = useState(false);
  const [opened, setOpened] = useState(false);
  const openedRef = useRef(false);

  const [phase, setPhase] = useState<Phase>("lock");
  const [method, setMethod] = useState<MethodId | null>(null);

  /* lock screen */
  const [typed, setTyped] = useState(0);
  const [reveal, setReveal] = useState(false);

  /* otp-shaped methods */
  const [otp, setOtp] = useState("------");
  const [filled, setFilled] = useState(0);
  const [arrived, setArrived] = useState(false);

  /* totp */
  const [totpLeft, setTotpLeft] = useState(TOTP_PERIOD);

  /* hardware */
  const [keyIn, setKeyIn] = useState(false);

  /* biometric */
  const [scan, setScan] = useState(0);
  const [holdHint, setHoldHint] = useState(false);
  const holding = useRef(false);

  /* the unlocked desktop.
     `loopDesktop` is memoised because IzMiniDesktop lists `onEnd` in
     the dep array that arms its timeline: a fresh closure every render
     restarted the script from BLANK on every state change here, so the
     desktop never got past opening Notepad. */
  const [cycle, setCycle] = useState(0);
  const [toast, setToast] = useState(false);
  const loopDesktop = useCallback(() => setCycle((c) => c + 1), []);

  /* ---------- timers ---------- */
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const ticks = useRef<ReturnType<typeof setInterval>[]>([]);
  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    ticks.current.forEach(clearInterval);
    ticks.current = [];
  }, []);
  const after = useCallback(
    (fn: () => void, ms: number) => {
      timers.current.push(setTimeout(fn, compact ? Math.min(ms, 90) : ms));
    },
    [compact]
  );
  useEffect(() => () => clearAll(), [clearAll]);

  /* ---------- compact detection ---------- */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 719px), (prefers-reduced-motion: reduce)");
    const apply = () => setCompact(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  /* ---------- the scrub ----------
     One rAF listener writing ONE variable, exactly ExplodedLaptop's
     machinery. It stops for good the moment the laptop is open: a
     reader who scrolls a few pixels while typing a password must not
     watch the lid shut on them. */
  useEffect(() => {
    const sec = secRef.current;
    const pin = pinRef.current;
    if (!sec || !pin) return;

    if (compact) {
      pin.style.setProperty("--wl-p", "1");
      openedRef.current = true;
      setOpened(true);
      return;
    }

    let raf = 0;
    let last = -1;
    const measure = () => {
      raf = 0;
      if (openedRef.current) return;
      const rect = sec.getBoundingClientRect();
      const span = rect.height - pin.offsetHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 1;
      const q = Math.round(p * 1000) / 1000;
      if (q !== last) {
        last = q;
        pin.style.setProperty("--wl-p", String(q));
      }
      /* 0.82, matching the CSS: the front elevation finishes arriving
         at 0.80, and a laptop that LOOKS open but ignores a click is
         worse than one that is still visibly folding. */
      if (q >= 0.82) {
        openedRef.current = true;
        pin.style.setProperty("--wl-p", "1");
        setOpened(true);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [compact]);

  /* ---------- the password ---------- */
  const typePassword = () => {
    if (typed > 0 || phase !== "lock") return;
    if (compact) {
      setTyped(PASSWORD.length);
      after(() => submit(), 220);
      return;
    }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= PASSWORD.length) {
        clearInterval(t);
        after(submit, 380);
      }
    }, 40);
    ticks.current.push(t);
  };

  const submit = () => {
    setTyped(PASSWORD.length);
    setPhase("verify");
    after(() => setPhase("pick"), 950);
  };

  /* ---------- choosing a factor ---------- */
  const choose = (m: MethodId) => {
    clearAll();
    setMethod(m);
    setPhase("run");
    setFilled(0);
    setArrived(false);
    setKeyIn(false);
    setScan(0);
    setHoldHint(false);
    holding.current = false;

    if (m === "sms" || m === "email") {
      setOtp(genOtp());
      after(() => setArrived(true), 850);
    } else if (m === "totp") {
      setOtp(genOtp());
      setTotpLeft(TOTP_PERIOD);
      setArrived(true);
    } else if (m === "push") {
      after(() => setArrived(true), 700);
    } else if (m === "hardware") {
      after(() => setKeyIn(true), 60);
      after(() => setArrived(true), compact ? 120 : 1000);
    } else {
      setArrived(true);
    }
  };

  /* the TOTP rotation — its own second-hand, running only while the
     authenticator is on screen */
  useEffect(() => {
    if (phase !== "run" || method !== "totp" || compact) return;
    const t = setInterval(() => {
      setTotpLeft((l) => {
        if (l <= 1) {
          setOtp(genOtp());
          setFilled(0);
          return TOTP_PERIOD;
        }
        return l - 1;
      });
    }, 1000);
    ticks.current.push(t);
    return () => clearInterval(t);
  }, [phase, method, compact]);

  /* ---------- the code walking across to the laptop ---------- */
  const useCode = () => {
    if (filled > 0) return;
    if (compact) {
      setFilled(6);
      after(grant, 200);
      return;
    }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setFilled(i);
      if (i >= 6) {
        clearInterval(t);
        after(grant, 340);
      }
    }, 90);
    ticks.current.push(t);
  };

  /* ---------- biometric: quick tap is not a scan ---------- */
  const holdStart = () => {
    if (holding.current || scan >= 100) return;
    holding.current = true;
    setHoldHint(false);
    setScan(0);
    const step = compact ? 100 : 3.2; // ~1.25s to fill the ring
    const t = setInterval(() => {
      setScan((p) => {
        const next = p + step;
        if (next >= 100) {
          clearInterval(t);
          holding.current = false;
          after(grant, 220);
          return 100;
        }
        return next;
      });
    }, 40);
    ticks.current.push(t);
  };
  const holdEnd = () => {
    if (!holding.current) return;
    holding.current = false;
    ticks.current.forEach(clearInterval);
    ticks.current = [];
    setScan(0);
    setHoldHint(true);
  };

  /* ---------- granted → the desktop ---------- */
  const grant = () => {
    sim.complete("access_granted");
    setPhase("granted");
    after(() => {
      setPhase("desktop");
      setCycle((c) => c + 1);
      after(() => setToast(true), 1400);
    }, 900);
  };

  const runAgain = () => {
    clearAll();
    setToast(false);
    setPhase("lock");
    setMethod(null);
    setTyped(0);
    setReveal(false);
    setFilled(0);
    setArrived(false);
    setKeyIn(false);
    setScan(0);
    setHoldHint(false);
    holding.current = false;
  };

  /* ---------- the tip line ---------- */
  const active = method ? METHODS.find((m) => m.id === method) : null;
  const tip = !opened
    ? "scroll to open the laptop"
    : phase === "lock"
      ? typed > 0
        ? "signing in…"
        : "click the password field to sign in"
      : phase === "verify"
        ? "the password was the easy part"
        : phase === "pick"
          ? "pick any method: this is the InstaSafe step"
          : phase === "run"
            ? (active?.tip ?? "")
            : phase === "granted"
              ? "second factor accepted"
              : "signed in at the OS, not in a browser";

  const shown = reveal ? PASSWORD.slice(0, typed) : "•".repeat(typed);

  return (
    <section
      ref={(el) => {
        secRef.current = el;
        sim.ref(el);
      }}
      className={`wl-stage${opened ? " is-open" : ""}${compact ? " is-compact" : ""}`}
      aria-label="Interactive Windows sign-in with multi-factor authentication"
    >
      <div className="wl-pin" ref={pinRef}>
        <a className="wl-skip" href="#summary">
          Skip the experience <span>&mdash; though the experience is the point</span>
        </a>

        <div className="wl-head">
          <span className="iz-ey">Windows logon MFA</span>
          <h1 className="wl-h1">
            The login <em>before the browser</em>.
          </h1>
          <p className="wl-lead">
            The second factor at the OS login &mdash; not a browser pretending to be one.
          </p>
        </div>

        <div className="wl-theatre">
          <div className="wl-machine">
            {/* ---- one machine, one camera: front elevation, hinged lid ----
                Written bottom-up and laid out column-reverse: the deck has
                to be PAINTED before the lid, or a shut lid shows the
                keyboard through itself. */}
            <div className="wl-front xl-root">
              {/* the deck: a plane exactly as long and as wide as the lid,
                  lying flat under the same camera, and the only part of
                  the machine that never moves */}
              <div className="wl-deckwrap" aria-hidden="true">
                <div className="wl-deck">
                  <span className="wl-keys" />
                  <span className="wl-trackpad" />
                  <span className="wl-lip" />
                </div>
              </div>

              <div className="wl-hinge" aria-hidden="true" />

              <div className="wl-fold">
                <div className="wl-lid">
                  <span className="wl-cam" aria-hidden="true" />
                  <div className={phase === "desktop" ? "wl-glass is-desk" : "wl-glass"}>
                    {phase === "desktop" ? (
                      <IzMiniDesktop scriptId="signedin" playing cycle={cycle} onEnd={loopDesktop} />
                    ) : (
                      <LockScreen
                        phase={phase}
                        method={method}
                        typed={typed}
                        shown={shown}
                        reveal={reveal}
                        onReveal={() => setReveal((r) => !r)}
                        onType={typePassword}
                        onSubmit={submit}
                        onChoose={choose}
                        otp={otp}
                        filled={filled}
                        arrived={arrived}
                        scan={scan}
                        holdHint={holdHint}
                        holdStart={holdStart}
                        holdEnd={holdEnd}
                        activeLabel={active?.label ?? ""}
                      />
                    )}
                  </div>
                </div>
                {/* the outside of the lid — what you look down on while
                    the machine is shut */}
                <span className="wl-shell" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* ---- what is happening on the other object in the room ----
              A SIBLING of the machine, not a child of it: the theatre
              reserves a column of this width on BOTH sides, so the
              laptop stays optically centred whether or not a phone is
              standing beside it. Nested inside `.wl-machine` (which is
              position:relative) it laid itself over the screen. */}
          <div
            className={`wl-aside${phase === "run" && method ? " is-on" : ""}${
              phase === "pick" || phase === "run" || phase === "granted" ? " is-held" : ""
            }`}
            aria-hidden={phase !== "run"}
          >
              {phase === "run" && method === "sms" && (
                <Phone title="Messages" subtitle="now">
                  <button className="wl-notif" onClick={useCode} disabled={filled > 0}>
                    <span className="wl-notif-h">InstaSafe verification</span>
                    <span className="wl-notif-b">
                      Your one-time code is <b>{otp}</b>. It expires in 5 minutes.
                    </span>
                    <span className="wl-notif-cta">{filled > 0 ? "Code used" : "Tap to use the code"}</span>
                  </button>
                  <span className="wl-phone-note">Sent to {PHONE_MASK}</span>
                </Phone>
              )}

              {phase === "run" && method === "email" && (
                <div className="wl-inbox">
                  <span className="wl-inbox-h">
                    <EnvelopeSimple weight="fill" aria-hidden="true" /> Mail &middot; InstaSafe
                  </span>
                  <button className="wl-notif" onClick={useCode} disabled={filled > 0}>
                    <span className="wl-notif-h">Your verification code</span>
                    <span className="wl-notif-b">
                      Code <b>{otp}</b> for the sign-in on WKS-4471.
                    </span>
                    <span className="wl-notif-cta">{filled > 0 ? "Code used" : "Tap to use the code"}</span>
                  </button>
                  <span className="wl-phone-note">Sent to {EMAIL_MASK}</span>
                </div>
              )}

              {phase === "run" && method === "totp" && (
                <Phone title="Authenticator" subtitle="alen.joseph">
                  <button className="wl-totp" onClick={useCode} disabled={filled > 0}>
                    <span className="wl-totp-code">
                      {otp.slice(0, 3)} {otp.slice(3)}
                    </span>
                    <span className="wl-totp-arc" aria-hidden="true">
                      <svg viewBox="0 0 52 52">
                        <circle cx="26" cy="26" r="22" className="wl-arc-bg" />
                        <circle
                          cx="26"
                          cy="26"
                          r="22"
                          className="wl-arc-fg"
                          strokeDasharray={2 * Math.PI * 22}
                          strokeDashoffset={2 * Math.PI * 22 * (1 - totpLeft / TOTP_PERIOD)}
                        />
                      </svg>
                      <b>{totpLeft}</b>
                    </span>
                  </button>
                  <span className="wl-phone-note">
                    {filled > 0 ? "Code used" : "Tap the code before it rotates"}
                  </span>
                </Phone>
              )}

              {phase === "run" && method === "push" && (
                <Phone title={PHONE_NAME} subtitle="InstaSafe">
                  {arrived ? (
                    <div className="wl-push">
                      <span className="wl-push-h">Approve this sign-in?</span>
                      <dl className="wl-push-rows">
                        <div>
                          <dt>Device</dt>
                          <dd>WKS-4471 &middot; Windows 11</dd>
                        </div>
                        <div>
                          <dt>IP</dt>
                          <dd>103.21.58.11</dd>
                        </div>
                        <div>
                          <dt>Where</dt>
                          <dd>Bengaluru, IN</dd>
                        </div>
                      </dl>
                      <button className="wl-approve" onClick={grant}>
                        <CheckCircle weight="fill" aria-hidden="true" /> Approve
                      </button>
                    </div>
                  ) : (
                    <span className="wl-waiting">
                      <CircleNotch weight="bold" aria-hidden="true" /> Sending the request&hellip;
                    </span>
                  )}
                  <span className="wl-phone-note">Only approve if this is you</span>
                </Phone>
              )}

              {phase === "run" && method === "hardware" && (
                <div className="wl-usb">
                  <span className="wl-usb-h">YubiKey 5 NFC &middot; FIDO2</span>
                  <div className={`wl-usb-rail${keyIn ? " is-in" : ""}`}>
                    <span className="wl-port" aria-hidden="true">
                      <i />
                    </span>
                    <span className="wl-key" aria-hidden="true">
                      <svg viewBox="0 0 124 46">
                        <rect x="0" y="16" width="16" height="14" rx="2" className="wl-key-con" />
                        <rect x="14" y="9" width="100" height="28" rx="14" className="wl-key-body" />
                        <circle cx="38" cy="23" r="3.5" className="wl-key-con" />
                        <circle cx="86" cy="23" r="11" className={arrived ? "wl-key-disc is-lit" : "wl-key-disc"} />
                        <circle cx="86" cy="23" r="5" className="wl-key-hole" />
                      </svg>
                    </span>
                  </div>
                  {arrived ? (
                    <button className="wl-approve" onClick={grant}>
                      <Fingerprint weight="bold" aria-hidden="true" /> Tap the gold disc
                    </button>
                  ) : (
                    <span className="wl-waiting">
                      <CircleNotch weight="bold" aria-hidden="true" /> Detecting the key&hellip;
                    </span>
                  )}
                  <span className="wl-phone-note">The key signs the challenge, not the password</span>
                </div>
              )}

              {phase === "run" && method === "bio" && (
                <div className="wl-usb">
                  <span className="wl-usb-h">Palm-rest reader</span>
                  <p className="wl-bio-note">
                    The sensor is already in the machine. Nothing is transmitted &mdash; the print is matched on the
                    device and only the result travels.
                  </p>
                  <span className="wl-phone-note">Press and hold the pad on the screen</span>
                </div>
              )}
          </div>

          <p className="wl-tip" aria-live="polite">
            {tip}
          </p>
        </div>

        {/* the congratulations, in page chrome rather than on the depicted screen */}
        <div className={`wl-won${phase === "desktop" && toast ? " is-on" : ""}`} role="status">
          <span className="wl-won-i" aria-hidden="true">
            <ShieldCheck weight="fill" />
          </span>
          <span className="wl-won-t">
            <b>Signed in with a second factor the OS asked for &mdash; not the browser.</b>
            <span>Verified with {active?.label ?? "a second factor"} &middot; Windows logon &middot; WKS-4471</span>
          </span>
          <button className="wl-again" onClick={runAgain}>
            <ArrowClockwise weight="bold" aria-hidden="true" /> Run it again
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   The depicted screen. Everything below this line is INSIDE the
   laptop's glass, which is why it carries literal colour rather
   than page tokens — a screen is a lit object in both themes.
   ============================================================ */

function LockScreen({
  phase,
  method,
  typed,
  shown,
  reveal,
  onReveal,
  onType,
  onSubmit,
  onChoose,
  otp,
  filled,
  arrived,
  scan,
  holdHint,
  holdStart,
  holdEnd,
  activeLabel,
}: {
  phase: Phase;
  method: MethodId | null;
  typed: number;
  shown: string;
  reveal: boolean;
  onReveal: () => void;
  onType: () => void;
  onSubmit: () => void;
  onChoose: (m: MethodId) => void;
  otp: string;
  filled: number;
  arrived: boolean;
  scan: number;
  holdHint: boolean;
  holdStart: () => void;
  holdEnd: () => void;
  activeLabel: string;
}) {
  return (
    <div className={`wl-lock ph-${phase}`}>
      {/* the same wallpaper the unlocked desktop wears — one machine */}
      <div className="izmd-wall" aria-hidden="true">
        <span className="izmd-bloom b1" />
        <span className="izmd-bloom b2" />
        <span className="izmd-bloom b3" />
        <span className="izmd-arc" />
      </div>

      <div className="wl-clock" aria-hidden="true">
        <b>10:39</b>
        <span>Sunday, 19 July</span>
      </div>

      <div className="wl-card">
        {/* ---------- credential ---------- */}
        {(phase === "lock" || phase === "verify") && (
          <div className="wl-cred">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="wl-av" src="/people/alen-joseph-256.webp" alt="" width={256} height={256} />
            <span className="wl-who">Alen Joseph</span>
            <span className="wl-dom">CORP\alen.joseph</span>

            {phase === "verify" ? (
              <span className="wl-verify">
                <CircleNotch weight="bold" aria-hidden="true" /> Verifying&hellip;
              </span>
            ) : (
              <>
                <div className="wl-field">
                  <button
                    className="wl-fieldbtn"
                    onClick={onType}
                    aria-label="Password field: click to sign in as Alen Joseph"
                  >
                    {typed === 0 ? (
                      <span className="wl-ph">Password</span>
                    ) : (
                      <span className={reveal ? "wl-pw is-plain" : "wl-pw"}>{shown}</span>
                    )}
                    <span className="wl-caret" aria-hidden="true" />
                  </button>
                  <button
                    className="wl-eye"
                    onClick={onReveal}
                    aria-label={reveal ? "Hide the password" : "Show the password"}
                    aria-pressed={reveal}
                  >
                    {reveal ? <EyeSlash weight="regular" /> : <Eye weight="regular" />}
                  </button>
                  <button
                    className="wl-go"
                    onClick={onSubmit}
                    disabled={typed < 1}
                    aria-label="Submit the password"
                  >
                    <ArrowRight weight="bold" />
                  </button>
                </div>
                <span className={reveal && typed > 0 ? "wl-egg is-on" : "wl-egg"}>
                  {reveal && typed > 0 ? "a password is a guess" : " "}
                </span>
              </>
            )}
          </div>
        )}

        {/* ---------- the InstaSafe step ---------- */}
        {phase === "pick" && (
          <div className="wl-mfa">
            <span className="wl-mfa-brand">
              <Mark /> InstaSafe
            </span>
            <h2 className="wl-mfa-h">Prove it&rsquo;s really you</h2>
            <p className="wl-mfa-s">Second factor required before Windows will let you in.</p>
            <div className="wl-grid">
              {METHODS.map((m) => (
                <button className="wl-m" key={m.id} onClick={() => onChoose(m.id)}>
                  <m.Icon weight="duotone" aria-hidden="true" />
                  <b>{m.label}</b>
                  <span>{m.sub}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ---------- a method, running ---------- */}
        {phase === "run" && method && (
          <div className="wl-flow">
            <span className="wl-mfa-brand">
              <Mark /> InstaSafe &middot; {activeLabel}
            </span>

            {(method === "sms" || method === "email" || method === "totp") && (
              <>
                <h2 className="wl-flow-h">
                  {method === "totp" ? "Enter the current code" : "Enter the code we sent"}
                </h2>
                <div className="wl-otp" role="group" aria-label="One-time passcode, 6 digits">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span className={i < filled ? "wl-cell is-on" : "wl-cell"} key={i}>
                      {i < filled ? otp[i] : ""}
                    </span>
                  ))}
                </div>
                <p className="wl-flow-s">
                  {filled >= 6
                    ? "Code accepted"
                    : method === "totp"
                      ? arrowTo("The authenticator is on the phone")
                      : arrowTo(`Delivered to ${method === "sms" ? PHONE_MASK : EMAIL_MASK}`)}
                </p>
              </>
            )}

            {method === "push" && (
              <>
                <h2 className="wl-flow-h">Waiting for approval</h2>
                <span className="wl-pulse" aria-hidden="true">
                  <BellRinging weight="fill" />
                </span>
                <p className="wl-flow-s">
                  {arrived ? arrowTo(`Sent to ${PHONE_NAME}. Approve it there`) : "Sending the request…"}
                </p>
              </>
            )}

            {method === "hardware" && (
              <>
                <h2 className="wl-flow-h">Insert your security key</h2>
                <span className="wl-pulse" aria-hidden="true">
                  <Key weight="fill" />
                </span>
                <p className="wl-flow-s">
                  {arrived ? arrowTo("Key detected. Tap the gold disc") : "Looking for an enrolled FIDO2 key…"}
                </p>
              </>
            )}

            {method === "bio" && (
              <>
                <h2 className="wl-flow-h">
                  {scan >= 100 ? "Fingerprint matched" : scan > 0 ? "Reading your print…" : "Touch the reader"}
                </h2>
                <button
                  className={`wl-pad${scan > 0 ? " is-scanning" : ""}${holdHint ? " is-hint" : ""}`}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    holdStart();
                  }}
                  onPointerUp={holdEnd}
                  onPointerLeave={holdEnd}
                  onPointerCancel={holdEnd}
                  onKeyDown={(e) => {
                    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                      e.preventDefault();
                      holdStart();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " " || e.key === "Enter") holdEnd();
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="Fingerprint reader: press and hold to scan"
                >
                  <Fingerprint weight="duotone" aria-hidden="true" />
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle
                      cx="50"
                      cy="50"
                      r="47"
                      strokeDasharray={2 * Math.PI * 47}
                      strokeDashoffset={2 * Math.PI * 47 * (1 - scan / 100)}
                    />
                  </svg>
                </button>
                <p className="wl-flow-s">
                  {holdHint
                    ? "Too quick. Hold until the ring fills"
                    : scan > 0
                      ? "Keep holding…"
                      : "Press and hold the pad"}
                </p>
              </>
            )}
          </div>
        )}

        {/* ---------- granted ---------- */}
        {phase === "granted" && (
          <div className="wl-granted">
            <span className="wl-granted-i" aria-hidden="true">
              <CheckCircle weight="fill" />
            </span>
            <b>Welcome, Alen</b>
            <span>Verified with {activeLabel}</span>
          </div>
        )}
      </div>

      <span className="wl-corner" aria-hidden="true">
        Windows sign-in &middot; InstaSafe agent connected
      </span>
    </div>
  );
}

/* ---------- the phone in the room ---------- */
function Phone({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="wl-phone">
      <span className="wl-phone-notch" aria-hidden="true" />
      <div className="wl-phone-scr">
        <span className="wl-phone-h">
          <b>{title}</b>
          <span>{subtitle}</span>
        </span>
        {children}
      </div>
    </div>
  );
}
