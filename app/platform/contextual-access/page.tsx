import type { Metadata } from "next";

import { ContextualPage } from "@/components/izpages/contextual/ContextualPage";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the page sheet. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/chatfaq.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/izpages/pro/sections.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/home2/izfootergrid.css";
import "@/components/home2/izusecase.css";
import "@/components/home2/gridcards.css";
import "@/components/home2/scrollsteps.css";
import "@/components/izpages/contextual/contextual.css";

/* THIS PAGE ABSORBED /platform/geofencing. The meta below deliberately
   carries "geofencing" — that route is now a 301 into #geofencing, and
   the merge only pays off if this page can rank for the query the
   retired page was holding. Both registry records were removed from
   lib/site-ia.ts when this route landed: leaving contextual-access
   would have collided with generateStaticParams, and leaving geofencing
   would have kept generating a page the redirect is meant to replace. */
export const metadata: Metadata = {
  title: {
    absolute: "Contextual Access Control | Geofencing, Geo-Binding, Time & Device Policy | InstaSafe",
  },
  description:
    "Access decisions built from IP, geolocation, time, device and role — including geo-binding to a country and geofencing a radius around a site. Evaluated on every request and re-checked during the session, not just at login.",
  alternates: { canonical: "/platform/contextual-access" },
};

/* The FAQ block, as structured data. Twelve questions, four of them
   inherited from the retired geofencing page — which is where the
   long-tail capture for that merge actually happens. Kept in sync by
   hand with FAQ in contextual-data.ts. */
const FAQ_LD = [
  [
    "What is contextual access control?",
    "Access control that evaluates the circumstances of each request — source, location, time, device and role — alongside the identity, and decides whether to allow it, require additional verification, reduce what is reachable, or deny it.",
  ],
  [
    "How is it different from RBAC?",
    "RBAC decides what a role is permitted to reach. Contextual access decides whether a particular request should be honoured. Roles remain the input; conditions sit on top of them.",
  ],
  [
    "Is contextual access the same as adaptive authentication?",
    "They overlap and are not identical. Adaptive authentication changes how hard it is to log in. Contextual access governs what happens after that too — how much is reachable, and what happens if conditions change while the session is open.",
  ],
  [
    "What is geofencing in access control?",
    "An area restriction: you draw a boundary — typically a radius around a site — and access is permitted inside it and denied or challenged outside it, regardless of credential validity. It is about premises, not jurisdictions.",
  ],
  [
    "How is geofencing different from geo-binding?",
    "Geofencing restricts access to an area you draw on a map. Geo-binding ties access to a jurisdiction — a country or a state — as a list rather than a shape. A country list will not keep a contractor off the plant floor, and a radius around the plant says nothing about which countries your data may be reached from. Most policies use both.",
  ],
  [
    "How accurate is geofencing and geo-binding?",
    "Both resolve location from the IP address, which is strong signal and not proof. A commercial VPN or a residential proxy can present an address inside a permitted country or near a site. That is why location never stands alone: a request that clears it still has to satisfy device binding, posture and role conditions.",
  ],
  [
    "What happens if someone travels?",
    "A time-limited exception on their group, with an end date, plus step-up MFA on the first request from the new location. The exception expires by itself and shows up in the audit record. The policy itself is never edited for a trip.",
  ],
  [
    "Does contextual access slow users down?",
    "It is invisible when conditions are normal, which is most of the time. Friction appears only when something is genuinely unusual, and usually as one additional factor rather than a refusal.",
  ],
  [
    "Can policies apply to some applications and not others?",
    "Yes. Conditions attach per application group, so a public intranet page and a production database can carry entirely different requirements for the same user.",
  ],
  [
    "What if the device cannot report its posture?",
    "Policy states the default. Most organisations treat an unreportable device as unmanaged and hand it the restricted session rather than denying outright.",
  ],
  [
    "Does contextual access need an agent?",
    "Device-based conditions need the agent, since posture cannot be established without it. IP, geolocation, time and role conditions work on clientless access too, at reduced depth.",
  ],
  [
    "Can I geofence down to a specific office or plant?",
    "Yes — that is what geofencing is for. A radius around the site restricts access to the area itself, which is a different control from binding access to the country the site sits in.",
  ],
  [
    "How does this help with DPDP or RBI expectations?",
    "It produces the two things access-control clauses ask for: enforcement of least privilege by condition, and a per-decision evidence trail naming the condition that applied. It supports demonstrating a control; it does not by itself discharge an obligation.",
  ],
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_LD.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/* ContextualPage owns the `.iz` wrapper and the theme toggle state
   (IzNav needs both), so this route stays a thin server component. */
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <ContextualPage />
    </>
  );
}
