import type { Metadata } from "next";

import { AcademyPage } from "@/components/izpages/academy/AcademyPage";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the page sheets. careers.css comes BEFORE academy.css and
   is not optional: the hero on this page IS the /careers photographic
   hero (`czr-hero czr-hero--shot`), reused rather than copied, so the
   two company pages open on the same room and the scrim stops stay
   measured in one place. academy.css owns everything below it. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/careers/careers.css";
import "@/components/izpages/academy/academy.css";

/* A BRAND-NEW URL, so nothing here is SEO-locked. It targets the
   queries this page can honestly win — "InstaSafe training",
   "InstaSafe certification", "zero trust training" — and the brand
   query "InstaSafe Academy", which has no page to land on today.
   The title goes through the root layout's `%s | InstaSafe` template,
   which is right for a page whose own name does not say the brand
   twice. */
export const metadata: Metadata = {
  title: "InstaSafe Academy | Zero Trust Training and Certification",
  description:
    "Learn and certify on InstaSafe: learning paths for administrators, deployment engineers and auditors, hands-on labs, and the Certified Associate, Professional and Expert exams.",
  alternates: { canonical: "/academy" },
};

/* Breadcrumb in the shape every other bespoke page on this site uses,
   plus the course-provider record. EducationalOrganization rather than
   Course: there is no single course on this page, and marking up a
   catalogue page as one Course is the kind of thing that earns a
   structured-data penalty rather than a rich result. */
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Homepage", item: "https://instasafe.com/" },
    { "@type": "ListItem", position: 2, name: "Academy", item: "https://instasafe.com/academy/" },
  ],
};

const academyLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "InstaSafe Academy",
  url: "https://instasafe.com/academy/",
  parentOrganization: { "@type": "Organization", name: "InstaSafe", url: "https://instasafe.com/" },
  description:
    "The training and certification arm of InstaSafe: learning paths, hands-on labs and the InstaSafe Certified Associate, Professional and Expert credentials.",
  /* where the courses, enrolment and certificates actually live */
  sameAs: ["https://instasafe.trainercentralsite.com/"],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(academyLd) }} />
      <AcademyPage />
    </>
  );
}
