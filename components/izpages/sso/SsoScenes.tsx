"use client";

import {
  EyeSlash,
  Fingerprint,
  Lock,
  MapPin,
  Monitor,
  ShieldCheck,
  SquaresFour,
  UsersThree,
  type Icon,
} from "@phosphor-icons/react";
import { LogoMark } from "@/components/brand/Logo";
import "./ssohero.css";

/* ============================================================
   SsoScenes — the hero visual for /zero-trust-features/single-sign-on.

   ONE LOGIN, READ LEFT TO RIGHT. The page's whole claim is a
   sequence: a person signs in once, five checks run inside that one
   login, and every application they were provisioned opens. Drawn as
   three columns in that order, the sentence and the picture say the
   same thing — which is the point of putting them side by side.

   STATIC. The page's moving interactive is OneLoginRace, further
   down, behind its own button. A hero that animates competes with
   the headline (see the interaction-placement rule).

   THE MARK, NOT A SHIELD. Product chrome carries <LogoMark />.
   ============================================================ */

type Check = { label: string; value: string; Icon: Icon };

const CHECKS: Check[] = [
  { label: "Password", value: "Verified", Icon: Lock },
  { label: "MFA", value: "Approved", Icon: Fingerprint },
  { label: "Device", value: "Trusted", Icon: Monitor },
  /* Bengaluru, not Bangalore — one spelling across the site. */
  { label: "Location", value: "Bengaluru, India", Icon: MapPin },
  /* "Risk · Low" implied a risk engine running on every sign-in.
     Adaptive step-up is real but it runs on risk profiles, and only
     where they have been configured, so a sign-in drawn as the
     default case shows the policy that actually decided it. */
  { label: "Policy", value: "Finance group", Icon: ShieldCheck },
];

/* Seven applications, six of them real brand marks we ship. Jira and
   Confluence are in the reference but we hold no licensed asset for
   them, so the rail uses integrations we actually own rather than
   inventing logos. The last row is an internal app and correctly has
   no vendor mark at all. */
type App = { name: string; logo?: string; Icon?: Icon };
const APPS: App[] = [
  { name: "AWS Console", logo: "aws" },
  { name: "Google Workspace", logo: "google" },
  { name: "GitHub", logo: "github" },
  { name: "Salesforce", logo: "salesforce" },
  { name: "Slack", logo: "slack" },
  { name: "Microsoft 365", logo: "microsoft-365" },
  { name: "HR Portal", Icon: UsersThree },
];

export function SsoHeroScene() {
  return (
    <div className="ssoh" aria-hidden="true">
      {/* ---------- one login ---------- */}
      <div className="ssoh-login">
        <LogoMark size={26} />
        <b>Welcome back</b>
        {/* one persona across the site, and a customer's address
            rather than ours — this is a drawing of a user signing in
            to their own tenant, not of us signing in to it */}
        <span className="ssoh-field">alen.joseph@acme.in</span>
        <span className="ssoh-field ssoh-field--pw">
          ••••••••••
          <EyeSlash size={13} weight="regular" />
        </span>
        <span className="ssoh-signin">Sign in</span>
      </div>

      {/* ---------- what runs inside it ---------- */}
      <div className="ssoh-auth">
        <div className="ssoh-auth-h">
          <Lock size={13} weight="regular" />
          Authentication
        </div>
        {CHECKS.map((c) => (
          <div className="ssoh-check" key={c.label}>
            <span className="ssoh-check-ic">
              <c.Icon size={15} weight="regular" />
            </span>
            <span className="ssoh-check-t">
              <b>{c.label}</b>
              <i>{c.value}</i>
            </span>
            <s />
          </div>
        ))}
        <div className="ssoh-granted">
          Access granted
          <span className="ssoh-tick">
            <ShieldCheck size={12} weight="regular" />
          </span>
        </div>
      </div>

      {/* ---------- and everything it opens ---------- */}
      <div className="ssoh-apps">
        {APPS.map((a) => (
          <div className="ssoh-app" key={a.name}>
            <span className="ssoh-app-l">
              {a.logo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={`/logos/integrations/${a.logo}.svg`} alt="" loading="lazy" decoding="async" />
              ) : (
                a.Icon && <a.Icon size={17} weight="regular" />
              )}
            </span>
            <b>{a.name}</b>
            <s />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   The three claims under the hero. Text only — this is the summary of
   the picture above it, so a second set of graphics would restate
   what the reader has just looked at.

   WAS FOUR, AND TWO OF THEM WERE NOT CLAIMS. "One identity" restated
   the headline, and "Nothing extra — no shared passwords, no excess
   access, no exceptions" is a slogan: three negations in a row that
   promise nothing a buyer can check. What is left is three things
   that are each either true or false about the product, and the
   third one ("off in one step") is the one competitors find hardest
   to match.
   ============================================================ */

const CELLS: { t: string; d: string; Icon: Icon }[] = [
  {
    t: "Checked at the door",
    d: "MFA and a device check run on the one sign-in, every time — not as a second portal afterwards.",
    Icon: ShieldCheck,
  },
  {
    t: "Keeps your provider",
    d: "Use InstaSafe as your identity provider, or behind the Entra ID, Okta or Google you already run.",
    Icon: Fingerprint,
  },
  {
    t: "Off in one step",
    d: "Disable a leaver once: refused everywhere, and cut immediately on private apps behind the gateway.",
    Icon: SquaresFour,
  },
];

export function SsoHeroCells() {
  return (
    <div className="ssoh-cells">
      {CELLS.map((c) => (
        <div className="ssoh-cell" key={c.t}>
          <c.Icon size={22} weight="regular" />
          <b>{c.t}</b>
          <span>{c.d}</span>
        </div>
      ))}
    </div>
  );
}
