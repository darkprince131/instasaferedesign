import type { Metadata } from "next";
import "./globals.css";
import "@/components/help/help-widget.css";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CONSENT_MODE_DEFAULT_SNIPPET } from "@/components/consent/consent-mode";
import { IzAnnounceBar } from "@/components/home2/IzAnnounceBar";
import { IzHelpWidget } from "@/components/help/IzHelpWidget";
import { PageContext } from "@/components/analytics/PageContext";

/* SELF-HOSTED. These were next/font/google until 1 Dec 2026; that
   loader is broken under `output: "export"` in Next 16.2.9 and the
   export is how this site deploys. See lib/iz-fonts.ts for the full
   error and why a plain `next build` does not reveal it. The
   @fontsource packages are plain CSS with the files alongside, so
   nothing is fetched at build time or at runtime. The family names
   they register are mapped to --font-inter and --font-mono in
   globals.css. */
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";

/* APEX, NOT WWW. The live sitemap — the record of what Google actually
   has indexed — lists every URL as https://instasafe.com/..., with no
   www. Canonicals, sitemap <loc>s and the robots Host must name the SAME
   host the index already uses, or every canonical on the site points at
   a hostname the index does not know: if www redirects to apex they all
   point at a redirect and Google is free to pick its own canonical, and
   if both resolve the equity splits across two hosts.

   IF DNS ACTUALLY SERVES www AS PRIMARY, this is the one line to flip —
   but flip it in all three files together (layout.tsx, sitemap.ts,
   robots.ts) or they will disagree. */
const SITE_URL = "https://instasafe.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "InstaSafe ZTNA — Zero Trust Access in One Console | VPN Alternative",
    template: "%s | InstaSafe",
  },
  description:
    "Replace your VPN with InstaSafe ZTNA: Zero Trust network access, MFA, SSO, database and server access, privileged session recording, and endpoint control from one console.",
  keywords: [
    "Zero Trust",
    "ZTNA",
    "VPN alternative",
    "MFA",
    "SSO",
    "secure remote access",
    "privileged access management",
    "InstaSafe",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "InstaSafe Technologies" }],
  /* SEARCH CONSOLE, APEX. Until this shipped, the only VERIFIED Search
     Console property was https://www.instasafe.com/ — the host the site
     does NOT serve. It reports 91 clicks in 90 days, all brand terms,
     because apex is what Google actually indexes and apex was
     unverified. Nobody could see organic performance at all.

     GTM verification was tried first and FAILED: Google's verifier does
     not execute JavaScript, and gtm.js is injected by next/script
     afterInteractive, so there is no container ID in the served HTML
     for it to find. The Google Analytics method fails for the same
     reason. A server-rendered meta tag is the only method this app's
     architecture supports — which is why this lives in metadata and not
     in the GTM container.

     public/google7fc3031f2f3de4e3.html carries the same verification by
     the file method, as a second anchor: if one is ever dropped the
     property stays verified on the other and the history survives.
     Removing BOTH un-verifies the property and silently ends data
     collection, so do not "tidy" them away. */
  verification: {
    google: "wqftNrtkhdTp24kUNlJMNjfhI8afbck2LLr0-HNJuPs",
  },
  openGraph: {
    title: "InstaSafe ZTNA — Zero Trust Access in One Console",
    description:
      "8 auth profiles, 7 app types, 25 device checks and privileged session recording. One console, no VPN.",
    url: SITE_URL,
    siteName: "InstaSafe",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "InstaSafe ZTNA — Zero Trust Access in One Console",
    description:
      "Replace the VPN. Unify identity, access, devices and audit in a single Zero Trust platform.",
  },
  /* robots.txt keeps crawlers off an internal review build; this keeps
     them off any single page of it that gets linked from somewhere they
     already crawl, which robots.txt cannot do. Set only by
     `npm run deploy:preview` — never by the production export. */
  robots:
    process.env.PREVIEW_NOINDEX === "1"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};

/* ============================================================
   THE BRAND ENTITY GRAPH.

   WHAT THIS IS FOR. A brand search for "instasafe" returned no
   knowledge panel for the company and no AI Overview, while Zscaler,
   Accops and Scalefusion returned both. Neither is something a site
   can switch on, but both are built out of the same raw material:
   an unambiguous machine-readable statement of who the company is,
   corroborated by the profiles it points at. This graph is the half
   of that we control. The rest — Wikidata, Crunchbase, the Google
   Business Profile — is listed in docs/brand-serp.md.

   THREE NODES, one @id each, cross-referenced:

     #organization  the company entity — the knowledge-panel candidate
     #website       the site, so the pages have a publisher to hang off
     #nav           the pages we would want chosen as sitelinks

   NO PRICE. The earlier SoftwareApplication carried `price: "2"` per
   user per month, which published per-user pricing in a format built
   for machines to quote back — the one number the brand rules say is
   never to go out. An Offer without a price is noise, so the whole
   offers node is gone with it.

   SITELINKS ARE NOT ORDERABLE. SiteNavigationElement is a hint, not an
   instruction; Google builds sitelinks from what people click and from
   the site's own link structure. The order below (MFA, then the demo)
   is the requested preference, and the nav and footer back it up. No
   markup makes it binding. */
const ORG_ID = `${SITE_URL}/#organization`;

/* Only profiles InstaSafe actually controls or is the named subject of.
   sameAs is an identity claim: a wrong or stale URL here teaches the
   entity resolver that two different companies are the same one. */
const SAME_AS = [
  "https://www.linkedin.com/company/instasafe/",
  "https://www.youtube.com/@InstaSafeZT",
  "https://www.g2.com/products/instasafe-technologies-pvt-ltd-instasafe-ztaa/reviews",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "InstaSafe",
      legalName: "InstaSafe Technologies Private Limited",
      alternateName: ["InstaSafe Technologies", "InstaSafe ZTNA"],
      url: SITE_URL,
      /* THE DEFINITIONAL SENTENCE. Written in the shape an extractive
         summariser can lift whole — "<name> is a <category> that
         <does what>" — because that is the form every AI Overview in
         the competitor set was built from. Keep it one sentence. */
      description:
        "InstaSafe is an Indian Zero Trust security company whose platform replaces the corporate VPN with per-application access, combining ZTNA, identity and single sign-on, multi-factor authentication, device posture checks and privileged session recording in one console.",
      slogan: "Secure access to every app, without the network.",
      foundingDate: "2012-11",
      foundingLocation: "Bengaluru, Karnataka, India",
      founder: { "@type": "Person", name: "Sandip Kumar Panda" },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/instasafe-logo-square.png`,
        width: 555,
        height: 555,
      },
      image: `${SITE_URL}/brand/instasafe-logo-square.png`,
      address: {
        "@type": "PostalAddress",
        /* THE ADDRESS GOOGLE AND THE REGISTRARS BOTH HOLD. The earlier
           string here was 62, 9th Main Road, Eshwara Layout, which matches
           nothing: the verified Business Profile, ZaubaCorp and Tracxn all
           give Akruti Chambers in Indiranagar instead. A postal address
           that disagrees with the Business Profile is the one field that
           actively costs an entity match, since the resolver uses name,
           address and phone together to decide two records are the same
           company. Same pincode, different street, so it had looked right.
           Confirmed with the user 2026-10-21. */
        streetAddress: "2nd Floor, 194, Akruti Chambers, Paramahansa Yoganand Road, Stage 2, Hoysala Nagar, Indiranagar",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560038",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-844-844-8548",
          contactType: "sales",
          email: "sales@instasafe.com",
          areaServed: "IN",
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-844-844-8548",
          contactType: "customer support",
          /* The page, not the portal. /support carries the portal link,
             the mailbox and the helpline together, and sends end users to
             their own IT helpdesk for the things only it can fix — which
             is the answer most people arriving on this contact point
             actually need. Added 2026-11-26 with the page. */
          url: `${SITE_URL}/support`,
          email: "support@instasafe.com",
          availableLanguage: "English",
        },
      ],
      areaServed: ["IN", "US", "AE", "SG", "DE"],
      knowsAbout: [
        "Zero Trust Network Access",
        "Multi-Factor Authentication",
        "Single Sign-On",
        "Identity and Access Management",
        "VPN replacement",
        "Privileged Access Management",
        "Device posture assessment",
        "Secure remote access",
      ],
      sameAs: SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "InstaSafe",
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#ztna`,
      name: "InstaSafe ZTNA",
      applicationCategory: "SecurityApplication",
      applicationSubCategory: "Zero Trust Network Access",
      operatingSystem: "Windows, macOS, Linux, iOS, Android",
      description:
        "Zero Trust Network Access that grants a user one application at a time instead of a seat on the network, with MFA, device posture and session recording applied on every request.",
      publisher: { "@id": ORG_ID },
      url: `${SITE_URL}/zero-trust-network-access/`,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#nav`,
      name: "InstaSafe",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "Multi-Factor Authentication", description: "Six MFA methods: push, TOTP, biometric, FIDO2, SMS and email.", url: `${SITE_URL}/multifactor-authentication/` },
        { "@type": "SiteNavigationElement", position: 2, name: "Book a Demo", description: "See the platform on your own applications with an InstaSafe engineer.", url: `${SITE_URL}/book-a-demo/` },
        { "@type": "SiteNavigationElement", position: 3, name: "Zero Trust Network Access", description: "Per-application access that replaces the VPN.", url: `${SITE_URL}/zero-trust-network-access/` },
        { "@type": "SiteNavigationElement", position: 4, name: "Platform", description: "ZTNA, identity, MFA, device trust and session recording in one console.", url: `${SITE_URL}/platform/` },
        { "@type": "SiteNavigationElement", position: 5, name: "Single Sign-On", description: "One login across every application you run.", url: `${SITE_URL}/zero-trust-features/single-sign-on/` },
        { "@type": "SiteNavigationElement", position: 6, name: "Login", description: "Find your company's InstaSafe login page.", url: `${SITE_URL}/login/` },
        { "@type": "SiteNavigationElement", position: 7, name: "Solutions", description: "VPN alternative, third-party access, privileged access and more.", url: `${SITE_URL}/solutions/` },
        { "@type": "SiteNavigationElement", position: 8, name: "About InstaSafe", description: "Founded in Bengaluru in 2012; offices in India, the US and Germany.", url: `${SITE_URL}/about-us/` },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="iz-fontbase" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.dataset.theme=t;}catch(e){}})();`,
          }}
        />
        {/* GOOGLE CONSENT MODE v2 DEFAULT — must stay HERE, in <head>, and
            must stay unconditional. It denies every Google consent signal
            before gtm.js exists; gtm.js is injected by next/script
            afterInteractive, i.e. long after this head script has run, so
            the ordering is structural rather than a race we hope to win.
            If the default were ever to land after gtm.js, Google would
            treat the visitor as legacy-untracked and the modeled counts
            for rejecting visitors would silently stop. Rationale and the
            snippet itself live in components/consent/consent-mode.ts. */}
        <script
          dangerouslySetInnerHTML={{ __html: CONSENT_MODE_DEFAULT_SNIPPET }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* PAGE TAXONOMY. Publishes page_type / page_topic for GA4 before
            anything else in the tree renders. Outside ConsentProvider on
            purpose — it writes no cookie and no identifier, only two
            constants derived from the URL. See components/analytics/
            PageContext.tsx. */}
        <PageContext />
        <ConsentProvider>
          {/* SKIP LINK — WCAG 2.4.1. Every page opens with the same nav;
              without this a keyboard or screen-reader user tabs through
              all of it on every single page before reaching content.
              Visually hidden until focused (see globals `.skip-link`). */}
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          {/* THE MAIN LANDMARK, added once here rather than in twelve page
              components. Audited: not one page had it, so "jump to main
              content" did nothing site-wide.

              The page shells render their own nav and footer INSIDE
              children, so both end up nested in <main>. `<nav>` keeps its
              role when nested; `<footer>` does NOT — it silently drops to
              generic. That is why IzFooter and IzFooterGrid now carry an
              explicit `role="contentinfo"`. Do not remove it. */}
          {/* THE ANNOUNCEMENT BAR IS ABOVE <main>, not inside a page.
              Every page shell renders its own nav, so putting the strip
              in one of them would put it on one page. Here it is sticky
              above all of them, and it renders nothing at all while
              lib/events.ts has no upcoming event. */}
          <IzAnnounceBar />
          <main id="main">{children}</main>
          <IzHelpWidget />
        </ConsentProvider>
      </body>
    </html>
  );
}
