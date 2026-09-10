import { submitLead, type HumanProof, type LeadMeta, type LeadResult } from "@/components/izdemo/zoho-lead";

/* ============================================================
   partner-lead — the partner application submission.

   Everything about how this posts — the endpoint, the no-cors
   constraint, the dev-build skip, the fifteen attribution passengers —
   lives once in components/izdemo/zoho-lead.ts and is not repeated
   here. Read that file before changing how this sends.

   This file owns exactly one thing: turning an application into the six
   contact fields Zoho's "Website Partner Form" declares.

   ------------------------------------------------------------
   WHY THE TRACK, REGION AND ACCOUNTS ARE COMPOSED INTO ONE FIELD.

   The Zoho form has the same visible field set as the demo form — name,
   email, mobile, company, and one free-text Requirement Notes
   (LEADCF21). The three questions that make a partner application
   different have no column of their own, so they are written into that
   field as labelled lines. A human reading the lead sees them
   immediately; a Zoho filter can match on them if it ever needs to.

   They are NOT what routes the record. `Form Type = Partner` does that,
   and it is sent as a hidden field by the server's form config — the workflow keys
   on it to set the lead's stage to Try Again (0%) and to create the
   Channel Partners record. The prose below is for people, not for
   automation, which is why losing a line of it costs nothing.

   IF ZOHO EVER GAINS REAL FIELDS for track, region and accounts, delete
   composeNote and send them as their own LEADCF columns. That is the
   better shape and this is the shape available today.
   ============================================================ */

export type PartnerApplication = {
  firstname: string;
  lastname: string;
  company: string;
  email: string;
  phone: string;
  /** One of the four track ids — see partners-data.ts. */
  track: string;
  region: string;
  /** Free text: the accounts they already serve. */
  accounts: string;
};

/** Human-readable track labels, for the CRM note rather than the UI. */
const TRACK_LABEL: Record<string, string> = {
  reseller: "Reseller",
  referral: "Referral",
  mssp: "MSSP",
  alliance: "Technology alliance",
};

function composeNote(app: PartnerApplication) {
  return [
    `Track: ${TRACK_LABEL[app.track] ?? app.track}`,
    `Region: ${app.region.trim()}`,
    "Accounts they already serve:",
    app.accounts.trim(),
  ].join("\n");
}

export function submitPartnerApplication(
  app: PartnerApplication,
  proof: HumanProof,
  meta?: LeadMeta
): Promise<LeadResult> {
  return submitLead("partner", {
    firstname: app.firstname,
    lastname: app.lastname,
    company: app.company,
    email: app.email,
    phone: app.phone,
    notes: composeNote(app),
  }, proof, meta);
}
