/* ============================================================
   DOCS_MAP — which product documentation each solution page links to.

   The docs site is the strongest asset the marketing site does not
   currently point at: it is the page an evaluator wants two minutes
   after the solution page has convinced them, and until now the only
   route to it was a search engine. So every solution page ends its
   related rail with two or three docs cards, chosen for THAT
   predicament — a VPN-alternative reader gets architecture, getting
   started and "run it alongside your VPN"; a compliance reader gets
   what is logged, the SIEM event stream and device posture.

   ▸ THE %20 IS LOAD-BEARING ◂ the docs live under a space-bearing
   folder name, `Zero Trust Application Access`. The encoded form
   below is the URL that answered 200 on 2026-09-04; re-encoding it
   (or "tidying" it to a hyphenated slug) 404s.

   ▸ NEVER THE LEGACY TAB ◂ the docs site still carries an ISA tab.
   Nothing here may point at it — it documents a product a solution
   page is not selling.

   ▸ ATTRIBUTION ◂ `docsHref` appends the campaign tags at render
   time rather than baking them into the map, so the same URL can be
   reused from a hero or a nav cell later with a different medium
   without editing fourteen entries.
   ============================================================ */

export type DocsCard = { label: string; url: string };

/** The SaaS tab's folder. Keep the %20 — see the header note. */
const B = "https://docs.instasafe.com/Zero%20Trust%20Application%20Access/";

export const DOCS_MAP: Record<string, DocsCard[]> = {
  "/solutions/vpn-alternative": [
    { label: "Architecture", url: `${B}002-architecture` },
    { label: "Getting started", url: `${B}003-gettingstarted` },
    { label: "Run alongside your VPN", url: `${B}010-VPNProfileSetup` },
  ],
  "/solutions/secure-remote-access": [
    { label: "Secure access use case", url: `${B}secureaccess` },
    { label: "Getting started", url: `${B}003-gettingstarted` },
    { label: "Agent installation", url: `${B}016-AgentInstallation` },
  ],
  "/solutions/third-party-access": [
    { label: "Agentless access", url: `${B}agentless` },
    { label: "Access policies", url: `${B}007-accesscontrol` },
    { label: "Audit logs", url: `${B}017-auditlog` },
  ],
  "/solutions/byod": [
    { label: "Device posture", url: `${B}deviceposture` },
    { label: "Agentless access", url: `${B}agentless` },
    { label: "MDM conditional access", url: `${B}mobile-device-management` },
  ],
  "/solutions/secure-cloud-access": [
    { label: "Gateways in your cloud", url: `${B}006-creatinggateways` },
    { label: "Architecture", url: `${B}002-architecture` },
    { label: "CrowdStrike integration", url: `${B}integrations-crowdstrike` },
  ],
  "/solutions/devops-security": [
    { label: "Publishing SSH, RDP and TCP apps", url: `${B}005-creatingapplication` },
    { label: "API-based SSO", url: `${B}apibasedsso` },
    { label: "App access", url: `${B}ztna_app_access` },
  ],
  "/solutions/secure-voip": [
    { label: "Publishing TCP/UDP apps", url: `${B}005-creatingapplication` },
    { label: "Architecture", url: `${B}002-architecture` },
  ],
  "/solutions/hybrid-work": [
    { label: "Always-On", url: `${B}alwayson` },
    { label: "Mobile agent", url: `${B}mobileagent` },
    { label: "The user login", url: `${B}015-userlogin` },
  ],
  "/solutions/privileged-access": [
    { label: "Phishing-resistant MFA", url: `${B}mfa-phishing-resistant` },
    { label: "Device authorization", url: `${B}deviceauthorization` },
    { label: "Audit logs", url: `${B}017-auditlog` },
  ],
  "/solutions/compliance": [
    { label: "What gets logged", url: `${B}017-auditlog` },
    { label: "SIEM event stream", url: `${B}018-eventstream` },
    { label: "Device posture", url: `${B}deviceposture` },
  ],
  "/solutions/mergers-acquisitions": [
    { label: "Import AD users", url: `${B}008-importADusers` },
    { label: "Azure AD sync", url: `${B}009-AzureADsync` },
    { label: "Architecture", url: `${B}002-architecture` },
  ],
  "/solutions/legacy-apps": [
    { label: "RADIUS server", url: `${B}ztaa-radius-server` },
    { label: "LDAP authentication", url: `${B}ldap-authentication` },
    { label: "MFA for network devices", url: `${B}network_devices_mfa` },
  ],
  "/solutions/database-access": [
    { label: "Publishing a database", url: `${B}005-creatingapplication` },
    { label: "Access policies", url: `${B}007-accesscontrol` },
    { label: "Audit logs", url: `${B}017-auditlog` },
  ],
  "/solutions/vdi-alternative": [
    { label: "Watermarking", url: `${B}watermarking` },
    { label: "Clipboard control", url: `${B}clipboardcontrol` },
    { label: "Agentless access", url: `${B}agentless` },
  ],
};

/**
 * The outbound URL, tagged. `route` is the page the click came from
 * ("/solutions/byod"); its last segment becomes the campaign, so the
 * docs team can see which predicament sent the reader.
 */
export function docsHref(url: string, route: string) {
  const campaign = route.replace(/\/+$/, "").split("/").filter(Boolean).pop() ?? "solutions";
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}utm_source=website&utm_medium=docs_cta&utm_campaign=${campaign}`;
}
