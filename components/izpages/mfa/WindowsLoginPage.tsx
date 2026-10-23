"use client";

import { useEffect, useState } from "react";
import {
  BellRinging,
  ChatCircleDots,
  EnvelopeSimple,
  Fingerprint,
  Key,
  Timer,
  type Icon,
} from "@phosphor-icons/react";

import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { WindowsLogin } from "./WindowsLogin";

/* ============================================================
   /multifactor-authentication/windows-login

   A NEW url nested under the SEO-locked MFA page it belongs to.
   Nothing in the live sitemap is touched: this sits BELOW one of
   those paths rather than beside it, so the parentage is legible
   to a crawler and to a person reading the address bar — the same
   shape /zero-trust-features/single-sign-on/login-race uses.

   Canonical points at itself. The demonstration is genuinely its
   own content, not a duplicate fragment of the MFA page, and the
   MFA page keeps its own simulator: one signature interactive per
   page, per the standing rule.

   The page is deliberately thin around the interactive. A signature
   page whose signature has to compete with four sections of prose
   is a page with no signature.
   ============================================================ */

type Theme = "dark" | "paper";

const SUMMARY: { Icon: Icon; label: string; body: string }[] = [
  {
    Icon: ChatCircleDots,
    label: "SMS OTP",
    body: "A one-time code to the enrolled number. The oldest second factor, and still the one that reaches a person with no app installed.",
  },
  {
    Icon: EnvelopeSimple,
    label: "Email OTP",
    body: "The same code to the mailbox on file. Useful where the phone is the thing that was lost, which is exactly when a recovery path matters.",
  },
  {
    Icon: Timer,
    label: "Authenticator",
    body: "A TOTP code that rotates on a fixed period. Nothing is transmitted to be intercepted: the code is derived from a shared secret and the clock.",
  },
  {
    Icon: BellRinging,
    label: "Push approval",
    body: "The request arrives on the paired phone carrying the device, IP and location it came from, so approving is a decision rather than a reflex.",
  },
  {
    Icon: Key,
    label: "Hardware key",
    body: "FIDO2 / WebAuthn. The key signs a challenge bound to the origin, which is what makes it the factor a convincing phishing page cannot borrow.",
  },
  {
    Icon: Fingerprint,
    label: "Biometric",
    body: "The reader already in the palm rest. The print is matched on the device; only the verdict travels, and nothing about the finger leaves the machine.",
  },
];

export function WindowsLoginPage() {
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  return (
    <div className="iz" data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      <WindowsLogin />

      {/* ---------------- THE SUMMARY STRIP ----------------
          Where the skip control lands, and where anyone who ran the
          whole thing ends up anyway. It is the only prose on the
          page, and it is the six factors written out — the thing the
          demonstration can only show one of at a time. */}
      <section className="iz-section wl-summary" id="summary">
        <div className="iz-wrap">
          <div className="iz-headblock">
            <span className="iz-ey">The six factors</span>
            <h2 className="iz-h2">
              Six ways to answer, <em>one place it is asked</em>.
            </h2>
            <p className="iz-lead">
              The Windows logon is the surface most MFA never reaches, because most MFA lives in a browser. InstaSafe
              puts the challenge in the OS sign-in itself. The agent brings the tunnel up before anyone has signed in,
              which is what lets a domain login work on a laptop sitting in a hotel.
            </p>
          </div>

          <div className="wl-sum-grid">
            {SUMMARY.map((s) => (
              <div className="wl-sum-c" key={s.label}>
                <s.Icon weight="duotone" aria-hidden="true" />
                <b>{s.label}</b>
                <span>{s.body}</span>
              </div>
            ))}
          </div>

          <p className="wl-sum-cta">
            <a data-cta="windows_login_page" className="iz-btn iz-btn-pri" href="/book-a-demo/">
              See it on your own machines
            </a>
            <a className="iz-btn iz-btn-ghost" href="/multifactor-authentication/">
              Back to Multi-Factor Authentication
            </a>
            <a className="iz-btn iz-btn-ghost" href="/zero-trust-features/always-on/">
              How the pre-logon tunnel works
            </a>
          </p>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
