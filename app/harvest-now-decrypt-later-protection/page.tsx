import { izFontVars } from "@/lib/iz-fonts";
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izsectionindex.css";
import "@/components/home2/izsidenav.css";
import "@/components/home2/chatfaq.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izpages/pro/sections.css";
import "@/components/iz-fx/fx.css";
/* the --xl-* drafting tokens the three diagrams and the real laptop
   geometry are both drawn against */
import "@/components/iz-fx/explodedlaptop.css";
/* this page's own two sheets */
import "@/components/izpages/pqc/quantumcore.css";
import "@/components/izpages/pqc/pqc.css";
import { PqcPage } from "@/components/izpages/pqc/PqcPage";
import { PQC_FAQ } from "@/components/izpages/pqc/pqc-data";
import type { Metadata } from "next";

/* ============================================================
   /harvest-now-decrypt-later-protection — the harvest-now-decrypt-later page.

   A NEW URL, chosen over /harvest-now-decrypt-later. "Harvest now,
   decrypt later" is the better phrase and the smaller query; "post
   quantum cryptography" is what the people writing the board paper
   actually type. So the URL and the title carry the category and the
   h1, the lead and the first section carry the phrase, which puts the
   page in front of both searches without splitting it across two.

   THE SOURCE OF EVERY FACT ON THIS PAGE IS
   components/izpages/pqc/pqc-data.ts, including the one product block
   that is deliberately switched off. Read its header before editing
   any claim here.
   ============================================================ */

export const metadata: Metadata = {
  /* the phrase leads, the category follows: the page has to be
     findable on both, and "harvest now, decrypt later" is the one
     this page is built to answer */
  title: "Harvest Now, Decrypt Later — Post-Quantum Cryptography (PQC)",
  description:
    "Harvest now, decrypt later: encrypted traffic recorded today can be opened once a quantum computer exists. What ML-KEM, ML-DSA and hybrid key exchange change, what the NIST and CNSA 2.0 dates require, and where to start on your own estate.",
  alternates: { canonical: "/harvest-now-decrypt-later-protection/" },
};

/* Built from the same array the page renders, so the markup and the
   visible thread cannot drift. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PQC_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function PostQuantumCryptographyPage() {
  return (
    <div className={izFontVars}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PqcPage />
    </div>
  );
}
