"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import type { HumanProof } from "./zoho-lead";

/* ============================================================
   HumanCheck — the three cheap questions, asked once for both forms.

     1. A HONEYPOT field a person never sees and a bot fills in.
     2. WHEN THE FORM MOUNTED, so a submit that arrives four seconds
        later can be refused.
     3. A CLOUDFLARE TURNSTILE token, when one is configured.

   The first two cost nothing, need no third party, and catch the class
   of bot that just replays a form. Turnstile is what catches the rest —
   but only the server's verdict counts. Everything here is a hint the
   client volunteers; app/api/lead/route.ts re-checks all of it, because
   a bot writing its own POST simply would not include any of it.

   ------------------------------------------------------------
   TURNSTILE IS OPTIONAL AND OFF UNTIL CONFIGURED.

   With no NEXT_PUBLIC_TURNSTILE_SITE_KEY this renders nothing visible
   and reports an empty token, and the server (which also has no secret)
   skips verification. That is deliberate: the honeypot, the clock, the
   disposable-domain list and the bot-company fingerprint all ship and
   work today, and nobody has to hold the deploy for a Cloudflare
   account. Set the two keys and the widget appears on both forms with
   no further code change.

   ------------------------------------------------------------
   WHY THE HONEYPOT IS NOT `display: none`.

   Well-built bots skip fields that are display:none precisely because
   it is the classic tell. This one is positioned off-canvas, kept out
   of the tab order, hidden from screen readers, and given autocomplete
   "off" so a password manager never fills it and turns a real visitor
   into a false positive.

   Its NAME matters more than its styling: "website" is a field a
   form-filling bot wants to complete. Renaming it to something like
   `hp_trap` would tell the bot exactly what it is.
   ============================================================ */

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "compact" | "flexible";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => string;
  reset: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Load the Turnstile script once per page, however many forms want it. */
let scriptPromise: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("turnstile script failed"));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export type HumanCheckHandle = {
  /** Everything the proxy needs to believe this came from a person. */
  proof: () => HumanProof;
  /** Clear the used token after a submit, so a retry gets a fresh one. */
  reset: () => void;
};

/**
 * Returns the handle the form submits with, and the node the form
 * renders. Two values rather than a ref-forwarding component, because
 * the caller needs the proof at submit time and the markup in the middle
 * of its own layout.
 */
export function useHumanCheck(): [HumanCheckHandle, React.ReactNode] {
  const trapRef = useRef<HTMLInputElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const widgetId = useRef<string | null>(null);
  const tokenRef = useRef("");
  const mountedAt = useRef(0);
  const [ready, setReady] = useState(false);
  const trapId = useId();

  /* Set on the client only. Rendering Date.now() during SSR would bake
     the build time into the HTML, and every visitor would look like they
     had the form open since the last deploy. */
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !boxRef.current || !window.turnstile) return;
        /* Turnstile paints a fixed-width iframe: 300px for "normal" and
           "flexible", 150px for "compact". The demo and partner forms sit
           inside a railed wrap and then their own panel padding, which on a
           393px phone leaves the field column around 225px — so "normal"
           hung 75px past the panel and cut the Cloudflare wordmark off.

           Scaling the widget down with a transform would fix the width and
           break something worse: the checkbox would drop under the 24px
           WCAG 2.2 AA target minimum. Switching size keeps the tap target
           at full size, so that is what happens here. */
        const avail = boxRef.current.getBoundingClientRect().width;
        widgetId.current = window.turnstile.render(boxRef.current, {
          sitekey: SITE_KEY,
          size: avail >= 300 ? "flexible" : "compact",
          /* The site is light-first with a real dark theme, and the
             widget has to sit in either without being a bright plate. */
          theme: "auto",
          callback: (token) => {
            tokenRef.current = token;
            setReady(true);
          },
          "expired-callback": () => {
            tokenRef.current = "";
            setReady(false);
          },
          "error-callback": () => {
            tokenRef.current = "";
            setReady(false);
          },
        });
      })
      .catch((err) => {
        /* Cloudflare unreachable, or an extension blocked the script.
           The server treats a missing token the same way it treats a
           verification outage — it allows the lead — so this must not
           stop the form working. */
        console.warn("[human-check] turnstile unavailable:", err);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const proof = useCallback<HumanCheckHandle["proof"]>(
    () => ({
      trap: trapRef.current?.value ?? "",
      renderedAt: mountedAt.current,
      turnstileToken: tokenRef.current,
    }),
    []
  );

  const reset = useCallback(() => {
    tokenRef.current = "";
    setReady(false);
    if (widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current);
    }
    mountedAt.current = Date.now();
  }, []);

  const node = (
    <>
      {/* Off-canvas rather than display:none — see the note at the top. */}
      <div className="iz-trap" aria-hidden="true">
        <label htmlFor={trapId}>Website</label>
        <input
          ref={trapRef}
          id={trapId}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      {SITE_KEY ? <div className="iz-turnstile" ref={boxRef} /> : null}
    </>
  );

  /* `ready` is not returned: the form must stay submittable while the
     widget is still solving or has failed to load. The server decides,
     and it is lenient by design about a token it could not verify. */
  void ready;

  return [{ proof, reset }, node];
}
