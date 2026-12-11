/**
 * lib/exposure-check/signatures.ts — the signature set.
 *
 * TWO RULES THAT ARE NOT NEGOTIABLE
 *
 * 1. A signature identifies WHAT a reachable service is. It never asserts
 *    that the host is vulnerable. The verdict of this tool is reachability.
 *    The `context` field is editorial framing about a product CLASS — it is
 *    never a claim about the host being checked.
 *
 * 2. Every signature declares a `bucket`: what InstaSafe can honestly
 *    claim about it. If you add a signature you must choose a bucket, and
 *    you must choose it as if the prospect's own network team is reading
 *    the result. Over-claiming here is how this tool loses a deal.
 */

export type Bucket = "REMOVES" | "DEPENDS" | "NOT_OURS" | "UNIDENTIFIED";

export const BUCKETS: Record<
  Bucket,
  { label: string; claim: string; tone: "primary" | "neutral" | "muted" }
> = {
/* THE SUBJECT OF EVERY LABEL IS THE CUSTOMER, NOT US.

   These used to read "InstaSafe removes this", which lands as InstaSafe
   taking something away from you — a vendor doing something to your
   estate. The GitLab page never makes that mistake: it says "Hide
   self-hosted servers" and "Take GitLab and GitHub off the internet".
   The customer acts, the customer gains, and the product is how. Same
   facts, and nobody reads it as a threat. */
  REMOVES: {
    label: "Can come off the internet",
    claim:
      "Only your own people sign in here. Behind ZTNA it keeps working for them and stops answering everybody else.",
    tone: "primary",
  },
  DEPENDS: {
    label: "Depends who signs in",
    claim:
      "Staff only, and this can come off the internet too. If customers or partners sign in here, it stays public — that is the job it does.",
    tone: "neutral",
  },
  NOT_OURS: {
    label: "Meant to be public",
    claim:
      "This needs a public address to do its job. Listed so the picture is complete.",
    tone: "muted",
  },
  UNIDENTIFIED: {
    label: "Not identified",
    claim:
      "Something here asks for a password and we will not guess the product. Worth a look. Not counted.",
    tone: "muted",
  },
};

export const CLASSES = {
  VPN: { label: "Remote access / VPN gateway", weight: 5 },
  GATEWAY: { label: "Application delivery gateway", weight: 5 },
  RDP: { label: "Remote desktop / VDI", weight: 4 },
  ADMIN: { label: "Management interface", weight: 5 },
  MAIL: { label: "Webmail / collaboration", weight: 2 },
  FILE: { label: "File transfer", weight: 2 },
  AUTH: { label: "Identity / SSO endpoint", weight: 1 },
} as const;

export type ClassId = keyof typeof CLASSES;

export interface Signature {
  id: string;
  vendor: string | null;
  product: string;
  cls: ClassId;
  bucket: Bucket;
  confidence: "high" | "medium" | "low";
  match: {
    /** Tested against each Set-Cookie value SEPARATELY, so `^` anchors work. */
    cookies?: RegExp[];
    headers?: [string, RegExp][];
    body?: RegExp[];
    finalUrl?: RegExp[];
  };
  context?: string;
}

/**
 * SAAS EXCLUSIONS — checked BEFORE fingerprinting.
 *
 * If a hostname's CNAME chain or final URL lands on one of these, the host
 * is someone else's SaaS, not the customer's exposed infrastructure. It is
 * dropped entirely and never reported as a finding.
 *
 * This list is the single most important correctness control in the tool.
 * `mail.company.com -> outlook.com` is Microsoft 365. Reporting it as the
 * customer's exposed Exchange is wrong, and the prospect will know it is
 * wrong the moment they read it, which destroys the credibility of
 * everything else on the page.
 *
 * ERR TOWARD EXCLUDING. A surface we failed to report costs a talking
 * point. A surface we reported wrongly costs the deal. Add to this list
 * whenever a real check surfaces a new SaaS.
 */
export const SAAS_EXCLUSIONS: RegExp[] = [
  /* Microsoft 365 — the false positive this list exists for. */
  /\.outlook\.com$/i,
  /\.office(365)?\.com$/i,
  /\.microsoftonline\.com$/i,
  /\.protection\.outlook\.com$/i,
  /\.sharepoint\.com$/i,
  /\.msappproxy\.net$/i, // Entra application proxy: Microsoft's edge, not theirs
  /\.azurefd\.net$/i,
  /* Found on instasafe.com's own records, 16 Nov 2026:
     mail.instasafe.com -> go.domains.live.com. This is Microsoft's legacy
     "mail for your domain" target and it is Microsoft's infrastructure,
     not the customer's — exactly the false positive the Exchange
     signature would otherwise have produced on our own domain. */
  /\.live\.com$/i,
  /* Google Workspace. */
  /\.google\.com$/i,
  /\.googlemail\.com$/i,
  /ghs\.googlehosted\.com$/i,
  /\.googleusercontent\.com$/i,
  /* Identity SaaS. */
  /\.okta\.com$/i,
  /\.oktapreview\.com$/i,
  /\.auth0\.com$/i,
  /\.duosecurity\.com$/i,
  /\.pingidentity\.com$/i,
  /\.pingone\.(com|eu|asia)$/i,
  /\.ping-eng\.com$/i,
  /\.onelogin\.com$/i,
  /\.jumpcloud\.com$/i,
  /* SSE / SASE edges. A portal behind one of these is the vendor's edge,
     not a public address the customer owns. */
  /\.zscaler(one|two|three|beta|gov)?\.net$/i,
  /\.zscloud\.net$/i,
  /\.netskope\.com$/i,
  /\.cloudflareaccess\.com$/i,
  /\.perimeter81\.com$/i,
  /\.twingate\.com$/i,
  /\.tailscale\.com$/i,
  /* Bare cloud and CDN hostnames: a host, not an identified product. */
  /\.amazonaws\.com$/i,
  /\.cloudfront\.net$/i,
  /\.azurewebsites\.net$/i,
  /\.azureedge\.net$/i,
  /\.trafficmanager\.net$/i,
  /\.herokudns\.com$/i,
  /\.vercel-dns\.com$/i,
  /\.netlify\.app$/i,
  /\.github\.io$/i,
  /\.wpengine\.com$/i,
  /\.hubspot\.(net|com)$/i,
  /* Business SaaS that answers on a vanity hostname. */
  /\.zoho(cloud)?\.(com|in|eu)$/i,
  /\.salesforce\.com$/i,
  /\.my\.salesforce\.com$/i,
  /\.atlassian\.net$/i,
  /\.slack\.com$/i,
  /\.zoom\.us$/i,
  /\.freshservice\.com$/i,
  /\.service-now\.com$/i,
  /* Our own control plane. Reporting a customer's InstaSafe tenant as one
     of their exposed surfaces would be the most embarrassing possible
     false positive. */
  /\.instasafe\.(com|io)$/i,
];

export const SIGNATURES: Signature[] = [
  /* ---------- bucket: REMOVES — employee-only access. ZTNA deletes the
     public address entirely, so this is the one bucket where InstaSafe can
     claim the surface stops existing. */

  {
    id: "fortinet-sslvpn",
    vendor: "Fortinet",
    product: "FortiGate SSL-VPN portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/SVPNCOOKIE/i],
      body: [/\/sslvpn\/js\//i, /fgt_lang/i, /\/remote\/login/i],
      finalUrl: [/\/remote\/login/i],
    },
    context:
      "Fortinet SSL-VPN portals were the surface targeted in the FortiBleed credential campaign.",
  },

  {
    id: "fortinet-admin",
    vendor: "Fortinet",
    product: "FortiGate management interface",
    cls: "ADMIN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/APSCOOKIE/i],
      body: [/\/ng\/prompt\?viewOnly/i, /logindisclaimer/i],
    },
    context:
      "An administrative interface on a public address is the highest-value target on a perimeter device.",
  },

  {
    id: "paloalto-globalprotect",
    vendor: "Palo Alto Networks",
    product: "GlobalProtect portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      body: [/global-protect\/login\.esp/i, /PanGlobalProtect/i],
      finalUrl: [/\/global-protect\//i],
    },
  },

  {
    id: "citrix-netscaler",
    vendor: "Citrix",
    product: "NetScaler Gateway",
    cls: "GATEWAY",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/^NSC_/i, /NSC_AAAC/i],
      headers: [["via", /NS-CACHE/i]],
      body: [/\/vpn\/js\//i, /logon\/LogonPoint/i],
      finalUrl: [/\/(vpn|logon)\//i],
    },
    context:
      "NetScaler Gateway has a long history of pre-authentication flaws under mass exploitation.",
  },

  {
    id: "ivanti-connect-secure",
    vendor: "Ivanti",
    product: "Connect Secure (formerly Pulse Secure)",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/DSSIGNIN/i, /^DSID=/i],
      body: [/dana-na\//i, /welcome\.cgi/i],
      finalUrl: [/dana-na/i],
    },
    context:
      "Connect Secure appliances have repeatedly appeared in the CISA Known Exploited Vulnerabilities catalog.",
  },

  {
    id: "cisco-asa-anyconnect",
    vendor: "Cisco",
    product: "ASA / Secure Client portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/^webvpn/i],
      body: [/\+CSCOE\+/i, /\/\+webvpn\+\//i],
      finalUrl: [/\+CSCOE\+/i],
    },
  },

  {
    id: "sonicwall-sma",
    vendor: "SonicWall",
    product: "SMA / NetExtender portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/^swap=/i, /sw_sessionId/i],
      body: [/cgi-bin\/welcome/i, /NetExtender/i],
      finalUrl: [/cgi-bin\/(welcome|userLogin)/i],
    },
  },

  {
    id: "f5-bigip-apm",
    vendor: "F5",
    product: "BIG-IP APM access portal",
    cls: "GATEWAY",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      cookies: [/MRHSession/i, /LastMRH_Session/i],
      body: [/\/my\.policy/i],
      finalUrl: [/my\.policy/i],
    },
  },

  {
    id: "checkpoint-mobile",
    vendor: "Check Point",
    product: "Mobile Access portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      body: [/sslvpn\/Login\/Login/i, /\bCVPN\b/],
      finalUrl: [/\/sslvpn\//i],
    },
  },

  {
    id: "sophos-userportal",
    vendor: "Sophos",
    product: "Firewall user portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "medium",
    match: {
      body: [/userportal\/webpages/i, /Sophos/i],
      finalUrl: [/userportal/i],
    },
  },

  {
    id: "watchguard",
    vendor: "WatchGuard",
    product: "Firebox SSL-VPN portal",
    cls: "VPN",
    bucket: "REMOVES",
    confidence: "medium",
    match: {
      body: [/WatchGuard/i, /sslvpn_logon/i],
      finalUrl: [/sslvpn/i],
    },
  },

  {
    id: "ms-rdweb",
    vendor: "Microsoft",
    product: "Remote Desktop Web Access",
    cls: "RDP",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      body: [/RDWeb\/Pages/i, /RDWAPage/i],
      finalUrl: [/\/RDWeb\//i],
    },
    context:
      "RD Web Access publishes a Windows credential prompt to the open internet.",
  },

  {
    id: "vmware-horizon",
    vendor: "Omnissa / VMware",
    product: "Horizon connection server",
    cls: "RDP",
    bucket: "REMOVES",
    confidence: "high",
    match: {
      body: [/portal\/webclient/i, /(VMware|Omnissa) Horizon/i],
      finalUrl: [/\/portal\/webclient/i],
    },
  },

  {
    id: "citrix-storefront",
    vendor: "Citrix",
    product: "StoreFront / Receiver for Web",
    cls: "RDP",
    bucket: "REMOVES",
    confidence: "medium",
    match: {
      body: [/Citrix (StoreFront|Receiver|Workspace)/i],
      finalUrl: [/\/Citrix\//i],
    },
  },

  /* ---------- bucket: DEPENDS — the audience decides whether we can claim
     it. Staff only and it can come off the internet; customers or partners sign in
     here and it stays, and we say so. */

  {
    id: "exchange-owa",
    vendor: "Microsoft",
    product: "Exchange / Outlook Web Access (on-premises)",
    cls: "MAIL",
    bucket: "DEPENDS",
    confidence: "high",
    match: {
      headers: [["x-owa-version", /.+/]],
      body: [/owa\/auth\/logon\.aspx/i],
      finalUrl: [/\/owa\//i],
    },
    context:
      "This is an on-premises Exchange front-end, not Microsoft 365 — hosts resolving to Microsoft are excluded before this point.",
  },

  {
    id: "moveit",
    vendor: "Progress",
    product: "MOVEit Transfer",
    cls: "FILE",
    bucket: "DEPENDS",
    confidence: "high",
    /* THE BARE PRODUCT NAME WAS A LIABILITY. `/MOVEit/i` matches the
       substring inside `sessionStorage.removeItem` — re-MOVEIT-em — so
       any page whose JavaScript clears a storage key was identified as
       Progress MOVEit Transfer at confidence "high", which fires on a
       single hit. It was caught against a real university department
       site. A product name short enough to live inside an ordinary word
       needs the word that follows it, or a token nobody else uses. */
    match: {
      body: [/MOVEit\s*(Transfer|DMZ|Automation|Cloud)/i, /MOVEitISAPI/i],
      finalUrl: [/human\.aspx/i],
    },
    context:
      "MOVEit Transfer was the entry point for one of the largest mass-exploitation events on record.",
  },

  {
    id: "cleo",
    vendor: "Cleo",
    product: "Harmony / VLTrader",
    cls: "FILE",
    bucket: "DEPENDS",
    confidence: "medium",
    match: { body: [/Cleo (Harmony|VLTrader|LexiCom)/i] },
  },

  /* ---------- bucket: NOT_OURS — must stay public to work at all, and we
     say so. This row costs us something, which is exactly why a sceptical
     reader believes the rest of the page. Do not optimise it away. */

  {
    id: "adfs",
    vendor: "Microsoft",
    product: "AD FS sign-in endpoint",
    cls: "AUTH",
    bucket: "NOT_OURS",
    confidence: "high",
    match: { body: [/adfs\/ls/i, /MSISSamlRequest/i], finalUrl: [/\/adfs\//i] },
    context:
      "Federation endpoints have to answer publicly. We flag it so the picture is complete, not to sell against it.",
  },

  /* ---------- bucket: UNIDENTIFIED — reported separately, NEVER counted in
     the verdict. This is what stops the tool shouting "exposed" at every
     login form on the internet. */

  {
    id: "generic-credential-prompt",
    vendor: null,
    product: "Unidentified credential prompt",
    cls: "VPN",
    bucket: "UNIDENTIFIED",
    confidence: "low",
    match: {
      body: [/<input[^>]+type=["']password["']/i],
      finalUrl: [
        /(vpn|sslvpn|remote|gateway|access|connect|portal|admin|console)/i,
      ],
    },
    context:
      "We could not name the product. Listed for your own follow-up; not included in the count.",
  },
];

/**
 * Hostnames remote-access infrastructure is conventionally published
 * under. Narrow this — never widen it — when the page is re-skinned for a
 * single vendor at the next CVE moment.
 */
export const WORDLIST = [
  "vpn", "sslvpn", "ssl-vpn", "remote", "remoteaccess", "access", "connect",
  "gateway", "gw", "portal", "secure", "secureaccess", "extranet",
  "citrix", "netscaler", "xenapp", "storefront",
  "globalprotect", "gp", "anyconnect", "asa", "firewall", "fw", "fortigate",
  "pulse", "ivanti", "juniper", "sonicwall", "watchguard", "sophos", "checkpoint",
  "rdp", "rds", "rdweb", "ts", "terminal", "vdi", "horizon", "desktop",
  "owa", "mail", "webmail", "exchange",
  "adfs", "sso", "auth", "login", "idp",
  "admin", "manage", "management", "console", "cpanel", "webadmin",
  "sftp", "files", "transfer", "moveit",
  "intranet", "internal", "corp", "staff",
  "jump", "bastion", "pam", "privileged",
];
