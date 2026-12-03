"use client";

import { FOOTER_COLUMNS } from "@/components/home2/iz-footer-data";
import "./legal.css";

/* ============================================================
   SitemapLinks — the HTML sitemap, as groups of plain links.

   Source of truth is the footer's column data plus the routes the
   chassis does not carry (the stories, the guides, the company pages,
   the legal set). If a page is added to the footer it appears here on
   the same day; the groups below are the ones the footer deliberately
   omits and a sitemap must not.

   ▸ THIS PAGE IS WHAT "REACHABLE FROM THE FOOTER" MEANS ◂ The footer
   mirrors the nav and stops there, by an explicit decision recorded in
   iz-footer-data.ts: hubs, not catalogues. That decision only holds if
   the one footer link that is a catalogue — Sitemap — actually carries
   everything, and for a long time it did not: twenty-three advertised
   URLs, the nine IDAM pages and nine per-application pages among them,
   were in the XML sitemap and linked from nowhere in the chassis.

   ▸ IT CANNOT LAG AGAIN. audit-links.mjs now fails the build when a
   path inside the sitemap gate is linked from neither the footer nor
   this file. Adding a page to lib/indexable.ts is therefore the whole
   job: the build tells you where it still has to appear.
   ============================================================ */

const EXTRA: { head: string; links: { label: string; href: string }[] }[] = [
  {
    head: "Case studies",
    links: [
      { label: "All case studies", href: "/case-studies/" },
      { label: "Zero Trust for banking", href: "/case-studies/Zero-trust-for-banking/" },
      { label: "Zero Trust for the IT sector", href: "/case-studies/Zero-trust-for-IT-sector/" },
      { label: "Zero Trust for logistics", href: "/case-studies/Zero-trust-for-logistics/" },
      { label: "Zero Trust for real estate", href: "/case-studies/Zero-trust-for-real-estate/" },
      { label: "Zero Trust for SAP access", href: "/case-studies/Zero-trust-for-SAP-Access/" },
      { label: "Zero Trust for ERP access", href: "/case-studies/Zero-trust-for-ERP-Access/" },
      { label: "Zero Trust on-premise for government", href: "/case-studies/Zero-trust-On-Premise-for-Government-enterprises/" },
      { label: "Zero Trust for life insurance", href: "/case-studies/zero-trust-for-life-insurance/" },
    ],
  },
  {
    head: "Guides",
    links: [
      { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
      { label: "Craft a Zero Trust strategy", href: "/craft-a-zero-trust-strategy/" },
      { label: "The State of Zero Trust Security 2023", href: "/the-state-of-zero-trust-security-2023/" },
      { label: "Trust Center", href: "/security/" },
    ],
  },
  {
    head: "Get in touch",
    links: [
      { label: "Book a demo", href: "/book-a-demo/" },
      { label: "Contact us", href: "/contact-us/" },
      { label: "InstaSafe on GeM", href: "/instasafe-on-gem/" },
    ],
  },
  {
    /* The nine IDAM pages. They sit under /solutions/ and are indexed,
       but the Solutions pane and the footer's Solutions track both
       carry the USE-CASE set, not this product-feature set, so until
       now nothing in the chassis pointed at any of them. */
    head: "Identity & access management",
    links: [
      { label: "Identity Governance & Administration", href: "/solutions/identity-governance-and-administration/" },
      { label: "Single Sign-On", href: "/solutions/idam-single-sign-on/" },
      { label: "Multi-Factor Authentication", href: "/solutions/idam-multi-factor-authentication/" },
      { label: "Access Control", href: "/solutions/idam-access-control/" },
      { label: "Authentication Protocols", href: "/solutions/idam-authentication-protocols/" },
      { label: "Directory Sync", href: "/solutions/idam-directory-sync/" },
      { label: "User Management", href: "/solutions/idam-user-management/" },
      { label: "Lifecycle Management", href: "/solutions/idam-lifecycle-management/" },
      { label: "Reporting & Analytics", href: "/solutions/idam-reporting-and-analytics/" },
    ],
  },
  {
    /* One page per application. These rank for "secure access for
       <app>" queries, which is the long tail this site has always had
       and never linked. */
    head: "Secure access, application by application",
    links: [
      { label: "Microsoft 365", href: "/solutions/securing-access-for-microsoft-365/" },
      { label: "Google Workspace", href: "/solutions/secure-access-for-google-workspace/" },
      { label: "GitHub", href: "/solutions/secure-access-for-github/" },
      { label: "GitLab", href: "/solutions/secure-access-for-gitlab/" },
      { label: "Salesforce", href: "/solutions/secure-access-for-salesforce/" },
      { label: "Jira", href: "/solutions/secure-access-for-jira/" },
      { label: "Zoho", href: "/solutions/secure-access-for-zoho/" },
      { label: "Outlook Web Access", href: "/solutions/secure-access-for-outlook-web-access/" },
      { label: "IceWarp Email", href: "/solutions/securing-access-for-icewarp-email/" },
    ],
  },
  {
    /* The rest of the advertised set: two inherited top-level URLs the
       nav reaches only through their newer equivalents, the login
       finder, and the two demo routes that hang off a feature page. */
    head: "More",
    links: [
      { label: "Secure remote access", href: "/secure-remote-access/" },
      { label: "VPN alternative", href: "/vpn-alternative/" },
      { label: "Conditional access", href: "/conditional-access/" },
      { label: "Find your login page", href: "/login/" },
      { label: "Check what you expose", href: "/research/exposure-check/" },
      { label: "Windows logon MFA", href: "/multifactor-authentication/windows-login/" },
      { label: "SSO, timed against a password", href: "/zero-trust-features/single-sign-on/login-race/" },
    ],
  },
  {
    head: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms & Conditions", href: "/terms-and-conditions/" },
      { label: "iOS App Terms of Use", href: "/ios-app-terms-of-use/" },
    ],
  },
];

export function SitemapLinks() {
  const groups = [...FOOTER_COLUMNS.map((c) => ({ head: c.head, links: c.links })), ...EXTRA];
  return (
    <div className="izsm">
      {groups.map((g) => (
        <section key={g.head} className="izsm-group">
          <h2 className="izsm-h">{g.head}</h2>
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
