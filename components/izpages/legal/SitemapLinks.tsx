"use client";

import { FOOTER_COLUMNS } from "@/components/home2/iz-footer-data";
import "./legal.css";

/* ============================================================
   SitemapLinks — the HTML sitemap, as groups of plain links.

   Source of truth is the footer's column data plus the routes the
   chassis does not carry (the eight stories, the guides, the company
   pages, the legal set). If a page is added to the footer it appears
   here on the same day; the extras below are the ones the footer
   deliberately omits and a sitemap must not.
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
