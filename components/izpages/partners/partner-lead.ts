import { appendAttribution } from "@/components/izdemo/zoho-lead";

/* ============================================================
   partner-lead — the /partners/apply submission.

   Same endpoint, same form tokens and the same no-cors constraint as
   the demo form; the reasoning for all three is written out once in
   components/izdemo/zoho-lead.ts and is not repeated here. Read that
   file before changing anything about how this posts.

   ------------------------------------------------------------
   WHY THE APPLICATION RIDES THE DEMO FORM.

   Zoho has one web form wired up for this site, and it creates Leads.
   A partner application is a different object — arguably a Deal or a
   record in a partner module — and it deserves its own form with its
   own fields. That form does not exist yet, and blocking a page on it
   would mean shipping a partner program with no way to apply.

   So the application composes its partner-specific answers into the
   one free-text field the existing form has (LEADCF21, the demo form's
   "what are you trying to solve?"), prefixed so nobody in the CRM
   mistakes it for an inbound demo request. Every application arrives
   with PARTNER APPLICATION as the first line of that field and the
   track in the company name, which is enough for a human to route it
   today and enough for a Zoho filter to route it tomorrow.

   THE PROPER FIX, when someone has ten minutes in Zoho: a dedicated
   web form with real fields for track, region and existing accounts,
   plus a Lead Source that says Partner rather than Website. At that
   point delete the composition below and post the fields directly.
   docs/partners-open-items.md carries this as an open item.
   ============================================================ */

const ENDPOINT = "https://crm.zoho.com/crm/WebToLeadForm";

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
    "PARTNER APPLICATION",
    `Track: ${TRACK_LABEL[app.track] ?? app.track}`,
    `Region: ${app.region.trim()}`,
    "Accounts they already serve:",
    app.accounts.trim(),
  ].join("\n");
}

export async function submitPartnerApplication(app: PartnerApplication): Promise<boolean> {
  const body = new FormData();
  body.append("First Name", app.firstname.trim());
  body.append("Last Name", app.lastname.trim());
  body.append("Email", app.email.trim());
  body.append("Mobile", app.phone.trim());
  body.append("Company", app.company.trim());
  body.append("LEADCF21", composeNote(app));
  body.append("actionType", "TGVhZHM=");
  body.append("returnURL", "https://instasafe.com/thank-you-demo/");
  body.append(
    "xnQsjsdp",
    "3fa7b0dc086e3ff23622b0a2272e55d83b2e8787ffa8c69c437001e8ba8bd648"
  );
  body.append("zc_gad", "");
  body.append(
    "xmIwtLD",
    "93c53bf2d6b9e06f0350ec667672f4a08c35e20848edd36b602377da378f5ee1"
  );

  /* A partner arrives through the same campaigns a customer does, and
     the channel team wants to know which. Same fifteen fields. */
  appendAttribution(body);

  if (process.env.NODE_ENV !== "production") {
    console.info("[partners/apply] dev build — application not sent:", app, Object.fromEntries(body));
    await new Promise((r) => setTimeout(r, 600));
    return true;
  }

  try {
    await fetch(ENDPOINT, { method: "POST", mode: "no-cors", body });
    return true;
  } catch (err) {
    console.error("[partners/apply] submit failed:", err);
    return false;
  }
}
