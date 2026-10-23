"use client";

import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { izFontVars } from "@/lib/iz-fonts";

import { IzLoginFinder } from "./IzLoginFinder";
import "./findlogin.css";

/* ============================================================
   /login — the page an end user is actually looking for.

   "InstaSafe login" is a query this site has never answered. The people
   typing it are employees of customers, and until now the only door the
   site offered them was the demo form, so that is where they went: into
   the sales CRM, as a lead nobody could help.

   The page is deliberately thin. One field, one answer, then the two
   places that can actually fix a password or an unlocked account: their
   own IT helpdesk first, InstaSafe support second. The only sales
   element is one line at the bottom for the visitor who turns out to be
   evaluating rather than signing in, because sending a buyer here by
   mistake should cost them a single click.

   Theme boilerplate matches IzBookDemo exactly, including the shared
   `is-theme` storage key.
   ============================================================ */

type Theme = "dark" | "paper";

/* Kept in sync by hand with the FAQPage JSON-LD in app/login/page.tsx:
   six entries there, six here. Every answer points at the IT helpdesk,
   because every one of these is something only the helpdesk can do. */
const FAQ = [
  {
    q: "Which InstaSafe product does my company use?",
    a: "Enter your work email above and the page will tell you, if your organisation is mapped. If it is not, ask your IT helpdesk. They set up your account, so they know which one you are on and where it signs in.",
  },
  {
    q: "I forgot my password.",
    a: "Your company's IT helpdesk resets it. InstaSafe does not hold your password and cannot reset it for you, because your organisation issues and controls its own user accounts.",
  },
  {
    q: "My OTP or MFA is not working.",
    a: "Ask your IT helpdesk to re-enrol your second factor. This usually happens after a phone is replaced, reset or has its time set wrong. Your helpdesk can clear the old enrolment in minutes.",
  },
  {
    q: "My account is locked.",
    a: "Your IT helpdesk unlocks it. Accounts lock after repeated failed sign-ins, which is the control working as intended, and only your own administrators can release it.",
  },
  {
    q: "I am on a new laptop or phone and cannot connect.",
    a: "New devices have to be approved before they can connect, because InstaSafe binds each account to hardware your organisation has allowed. Your IT helpdesk approves the new device.",
  },
  {
    q: "I work at InstaSafe's customer but my domain is not recognised.",
    a: "Some organisations sign in on an address of their own, and some use a different email domain internally. Raise a ticket with us and we will trace the right portal with your IT team, or ask your helpdesk directly, which is usually faster.",
  },
];

export function IzFindLogin() {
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
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      <section className="izfl-stage iz-railed">
        <div className="iz-wrap izfl-stage-in">
          <div className="izfl-copy">
            <p className="izfl-eyebrow">Find my login</p>
            <h1 className="izfl-h1">
              Find your company&apos;s <em>InstaSafe login</em>.
            </h1>
            <p className="izfl-lede">
              If your office uses InstaSafe, your login page is on your own company&apos;s address, not on this website. Enter your work email and
              we will point you to the right one.
            </p>
          </div>

          <div className="izfl-panel">
            <IzLoginFinder variant="page" />
          </div>
        </div>
      </section>

      <section className="izfl-faq iz-railed">
        <div className="iz-wrap">
          <p className="izfl-eyebrow">Login problems</p>
          <h2 className="izfl-h2">Your IT team holds the keys.</h2>
          <p className="izfl-faq-lede">
            InstaSafe builds the access system your organisation runs. Your organisation issues the accounts inside it. That is why a password,
            an OTP or a locked account is always your own helpdesk&apos;s to fix, and why going to them first is the fastest route back in.
          </p>

          <dl className="izfl-faq-list">
            {FAQ.map((f) => (
              <div className="izfl-faq-item" key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>

          {/* The one sales line on the page, at the end, for the visitor
              who turns out not to be an end user at all. */}
          <p className="izfl-demo-out">
            Not an InstaSafe user yet, and here to evaluate it?{" "}
            <a className="izfl-demo-link" href="/book-a-demo/">
              Book a demo instead
            </a>
            .
          </p>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
