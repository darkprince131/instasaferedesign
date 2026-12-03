/* ============================================================
   ▸ 2026-10-05 ◂ SHADOWED, NOT DELETED. The original 96 term pages were
   found alive in a second Ghost install at /glossary/ on the legacy box,
   and Caddy now proxies /glossary and /glossary/* straight to it (see
   deploy/Caddyfile and the note in lib/redirects.ts). Nothing below is
   served while that rule stands. It is kept as the fallback for when
   /glossary comes back to this app, so the premise stated in the next
   paragraph — "the old term pages were not recoverable" — is obsolete.

   The Zero Trust glossary — every term the old site carried as its own
   /glossary/<slug> page, defined in one paragraph each, on one page.

   Slugs are the OLD URLs (lib/redirects.ts sends each one here, to its
   own anchor). Definitions were written 2026-09-06 — the old term pages
   were not recoverable from the export — in the site's plain-language
   register: what the thing is, why it matters, where InstaSafe fits.
   `to` is the platform page the term leads to; `cat` groups the list.
   No vendor names, no numbers, no claims about InstaSafe beyond what
   the linked page already makes.
   ============================================================ */

export type GlossaryCat =
  | "Authentication & MFA"
  | "Single sign-on & federation"
  | "Identity & directories"
  | "Provisioning & lifecycle"
  | "Access control"
  | "Privileged access"
  | "VPN, network & Zero Trust"
  | "Cloud security"
  | "Endpoint & threats"
  | "Data protection & web";

export type GlossaryTerm = { slug: string; term: string; def: string; cat: GlossaryCat; to: string; toLabel: string };

const MFA = { to: "/multifactor-authentication/", toLabel: "Multi-Factor Authentication" };
const SSO = { to: "/zero-trust-features/single-sign-on/", toLabel: "Single Sign-On" };
const IAM = { to: "/platform/iam/", toLabel: "Identity & Access Management" };
const CTX = { to: "/platform/contextual-access/", toLabel: "Contextual Access" };
const PAM = { to: "/solutions/privileged-access/", toLabel: "Privileged Access" };
const VPN = { to: "/solutions/vpn-alternative/", toLabel: "VPN Alternative" };
const ZTNA = { to: "/zero-trust-network-access/", toLabel: "Zero Trust Network Access" };
const ZT = { to: "/what-is-zero-trust/", toLabel: "What is Zero Trust?" };
const CLOUD = { to: "/solutions/secure-cloud-access/", toLabel: "Secure Cloud Access" };
const EP = { to: "/platform/endpoint-controls/", toLabel: "Endpoint Controls" };
const POST = { to: "/zero-trust-features/device-posture-check/", toLabel: "Device Posture Check" };
const SEB = { to: "/secure-enterprise-browser/", toLabel: "Secure Enterprise Browser" };
const VDI = { to: "/solutions/vdi-alternative/", toLabel: "VDI Alternative" };
const DEV = { to: "/solutions/devops-security/", toLabel: "DevOps Security" };
const COMP = { to: "/solutions/compliance/", toLabel: "Compliance & Regulatory" };
const BIND = { to: "/zero-trust-features/device-binding/", toLabel: "Device Binding" };
const TPA = { to: "/solutions/third-party-access/", toLabel: "Third-Party & Vendor Access" };

const T = (slug: string, term: string, cat: GlossaryCat, link: { to: string; toLabel: string }, def: string): GlossaryTerm => ({
  slug,
  term,
  cat,
  def,
  ...link,
});

export const GLOSSARY: GlossaryTerm[] = [
  /* ---------- Authentication & MFA ---------- */
  T("what-is-single-factor-authentication", "Single-factor authentication", "Authentication & MFA", MFA, "Proving who you are with one piece of evidence, almost always a password. One factor means one thing to steal, guess or phish, which is why every regulator that writes an access clause now asks for a second."),
  T("what-is-two-factor-authentication", "Two-factor authentication (2FA)", "Authentication & MFA", MFA, "A login that needs two different kinds of evidence: something you know, such as a password, plus something you have, such as a phone or a hardware key. A stolen password on its own stops working."),
  T("what-is-three-factor-authentication", "Three-factor authentication", "Authentication & MFA", MFA, "Two-factor plus a third category, usually something you are: a fingerprint or a face. Used where the resource justifies the friction; most deployments get there through step-up rather than every time."),
  T("what-is-cloud-mfa", "Cloud MFA", "Authentication & MFA", MFA, "Multi-factor authentication delivered as a service rather than an appliance: the second factor is verified by a hosted platform that any application or gateway can call. Nothing to rack, and the same factor works for every app."),
  T("how-to-set-up-mfa-for-remote-desktop", "MFA for remote desktop", "Authentication & MFA", MFA, "Putting a second factor in front of RDP so that a password alone cannot open a Windows session. Done properly it sits at the gateway, so the desktop itself never has to be reachable to be protected."),
  T("what-is-biometric-authentication", "Biometric authentication", "Authentication & MFA", MFA, "Verifying a person by a physical trait: fingerprint, face or iris. Strong because the factor cannot be forgotten or written down; it should still be one factor among several rather than the only one."),
  T("what-is-biometric-verification", "Biometric verification", "Authentication & MFA", MFA, "Matching a live biometric sample against a stored template to confirm a claimed identity. Distinct from identification, which asks who someone is; verification asks whether they are who they say."),
  T("what-is-certificate-based-authentication", "Certificate-based authentication", "Authentication & MFA", BIND, "Proving identity with a digital certificate issued to a person or a device. A device certificate is how an access platform knows the laptop is the laptop it approved, before any password is typed."),
  T("what-is-fido-authentication", "FIDO authentication", "Authentication & MFA", MFA, "An open standard for phishing-resistant login using public-key cryptography: the private key never leaves the authenticator, so there is nothing a fake site can capture. Hardware keys and platform authenticators speak it."),
  T("what-is-webauthn", "WebAuthn", "Authentication & MFA", MFA, "The browser API through which websites use FIDO authenticators. It is what lets a login page ask for a fingerprint or a security key without any plugin, and what makes passkeys work."),
  T("what-is-a-time-based-one-time-password-totp", "Time-based one-time password (TOTP)", "Authentication & MFA", MFA, "A six-digit code generated from a shared secret and the current time, valid for about thirty seconds. Authenticator apps implement it; it works offline and does not depend on a phone network."),
  T("limitations-of-knowledge-based-authentication", "Knowledge-based authentication", "Authentication & MFA", MFA, "Verifying identity through things a person is supposed to know: security questions, a mother's maiden name. Its limitation is that the answers are guessable, searchable or already leaked, which is why it is no longer accepted as a factor on its own."),
  T("what-is-modern-authentication", "Modern authentication", "Authentication & MFA", MFA, "The umbrella term for token-based login built on OAuth 2.0 and OpenID Connect, with MFA and conditional access in the flow, replacing basic authentication where a password travels with every request."),

  /* ---------- SSO & federation ---------- */
  T("what-is-web-sso", "Web single sign-on", "Single sign-on & federation", SSO, "One login that vouches for a person to many web applications, so they sign in once and each application trusts a signed assertion instead of asking for its own password."),
  T("what-is-federated-identity-and-how-does-it-work", "Federated identity", "Single sign-on & federation", SSO, "An arrangement where one organisation's identity provider is trusted by another's applications. The user authenticates at home; the application receives a signed statement of who they are, via SAML or OpenID Connect."),
  T("what-is-adfs", "ADFS", "Single sign-on & federation", SSO, "Active Directory Federation Services: Microsoft's on-premise component that turns an Active Directory login into federated tokens applications can trust. Many estates keep it in place while a cloud identity layer sits in front."),
  T("what-is-an-identity-provider-idp", "Identity provider (IdP)", "Single sign-on & federation", SSO, "The system that authenticates people and issues the assertions applications rely on. Every single sign-on flow has one; an access platform either is the IdP or takes its word for it."),
  T("what-is-web-access-management-wam", "Web access management (WAM)", "Single sign-on & federation", SSO, "The older category of products that put authentication and authorisation in front of web applications, usually through an agent or a reverse proxy. Its concern, who may reach which URL, lives inside Zero Trust application access today."),
  T("what-is-oauth-2-0", "OAuth 2.0", "Single sign-on & federation", SSO, "The authorisation framework that lets an application act on a person's behalf with a scoped token instead of their password. OpenID Connect adds the identity layer that makes it usable for login."),

  /* ---------- Identity & directories ---------- */
  T("what-is-identity-and-access-management-iam", "Identity and access management (IAM)", "Identity & directories", IAM, "The discipline of knowing who someone is, what they may reach, and proving both on every request. Directories, authentication, authorisation and lifecycle in one place."),
  T("what-is-ciam", "Customer IAM (CIAM)", "Identity & directories", IAM, "Identity management for customers rather than employees: self-registration, consent, social login and scale, with the same authentication strength underneath."),
  T("what-is-identity-as-a-service", "Identity as a service (IDaaS)", "Identity & directories", IAM, "Identity and access management delivered from the cloud: directory, SSO, MFA and lifecycle as a subscription rather than servers you run."),
  T("what-are-directory-services", "Directory services", "Identity & directories", IAM, "The database of people, groups and devices an organisation authenticates against. Active Directory and LDAP directories are the classic forms; a cloud directory plays the same role for SaaS."),
  T("what-is-azure-active-directory", "Azure Active Directory (Entra ID)", "Identity & directories", IAM, "Microsoft's cloud directory and identity provider, now called Entra ID. Most estates sync it from on-premise Active Directory and let it issue the tokens SaaS applications trust."),
  T("a-complete-guide-on-active-directory-authentication", "Active Directory authentication", "Identity & directories", IAM, "Logging in against an on-premise Active Directory domain, historically over Kerberos or NTLM. Remote machines that must still join the domain are exactly the case domain joining over Zero Trust exists for."),
  T("what-is-ldap-authentication-and-how-does-it-work", "LDAP authentication", "Identity & directories", IAM, "Authenticating by binding to an LDAP directory with a username and password. Simple and everywhere; also the reason a second factor has to be added in front of it rather than inside it."),
  T("what-is-jwt-and-how-does-it-works", "JSON Web Token (JWT)", "Identity & directories", IAM, "A signed, self-contained token that carries claims about a user. Applications verify the signature instead of calling back to the issuer, which is what makes stateless API authentication possible."),
  T("what-is-api-authentication-and-authorisation", "API authentication and authorisation", "Identity & directories", IAM, "Proving who is calling an API and deciding what that caller may do: tokens, keys or certificates for the first, scopes and policy for the second. Machine identities need the same rigour as people."),
  T("what-is-authentication-authorisation-and-accounting-aaa", "Authentication, authorisation and accounting (AAA)", "Identity & directories", IAM, "The three questions every access system answers: who are you, what may you do, and what did you do. RADIUS and TACACS+ are the protocols network equipment uses to ask them."),
  T("what-is-an-api-key", "API key", "Identity & directories", IAM, "A long secret string that identifies a calling application. Convenient and dangerous in equal measure: it is a password that never expires unless someone makes it, and it says nothing about the person behind the call."),
  T("what-is-email-authentication", "Email authentication", "Identity & directories", IAM, "The set of DNS-published checks (SPF, DKIM and DMARC) that let a receiving mail server verify a message really came from the domain it claims. It protects the brand from impersonation, not the inbox from every threat."),
  T("how-to-authenticate-your-email-in-5-steps", "Setting up email authentication", "Identity & directories", IAM, "Publishing SPF, signing with DKIM, adding a DMARC policy, monitoring the reports, then moving the policy from monitor to reject. Five steps, each one a DNS record and a decision."),
  T("how-to-secure-apis-from-injection-attacks", "API injection attacks", "Identity & directories", IAM, "Attacks that smuggle commands into API input: SQL, NoSQL, command or LDAP injection. The defence is validation and parameterisation at the API, and never trusting the caller more than the token proves."),
  T("what-is-the-owasp-api-security-top-10", "OWASP API Security Top 10", "Identity & directories", IAM, "The most common categories of API vulnerability, ranked. Broken object- and function-level authorisation lead the list, which is why authorisation, not just authentication, decides whether an API is safe."),

  /* ---------- Provisioning & lifecycle ---------- */
  T("what-is-provisioning", "Provisioning", "Provisioning & lifecycle", IAM, "Creating the accounts and entitlements a person needs when they join or change role. Done by hand it lags; done from the directory it happens the day HR says so."),
  T("what-is-automated-provisioning", "Automated provisioning", "Provisioning & lifecycle", IAM, "Creating and updating accounts across applications from one source of truth, without tickets. SCIM is the usual protocol; the directory is the usual source."),
  T("what-is-deprovisioning", "Deprovisioning", "Provisioning & lifecycle", IAM, "Removing access when a person leaves or a role ends. The half of lifecycle that matters most to an auditor, because an account that outlives its owner is a credential nobody is watching."),
  T("what-is-user-provisioning-and-deprovisioning", "User provisioning and deprovisioning", "Provisioning & lifecycle", IAM, "The full cycle: grant on join, adjust on move, revoke on leave. One directory group driving every application is what turns offboarding into a single action."),
  T("what-is-just-in-time-provisioning", "Just-in-time provisioning", "Provisioning & lifecycle", IAM, "Creating an account in an application the first time a person signs in through single sign-on, from the attributes in the assertion. No pre-creation, no orphaned accounts for people who never showed up."),
  T("what-is-user-lifecycle-management", "User lifecycle management", "Provisioning & lifecycle", IAM, "Managing identity from onboarding through every role change to offboarding, with entitlements following the person's status in the directory rather than in someone's memory."),
  T("what-is-user-management", "User management", "Provisioning & lifecycle", IAM, "The everyday administration of accounts, groups and attributes. Consolidated in one console it is a task; spread across fifteen applications it is a headcount."),
  T("what-is-self-service-password-reset", "Self-service password reset", "Provisioning & lifecycle", IAM, "Letting people reset their own password after proving identity another way, usually a second factor. Removes the commonest helpdesk ticket and a favourite social-engineering route in one move."),

  /* ---------- Access control ---------- */
  T("what-is-access-control-models", "Access control models", "Access control", CTX, "The formal ways of deciding who may do what: discretionary, mandatory, role-based and attribute-based. Modern access policy mixes role with attributes such as device posture, location and time."),
  T("what-is-role-based-access-control-rbac", "Role-based access control (RBAC)", "Access control", CTX, "Granting permissions to roles and assigning people to roles, so access follows the job rather than the individual. Simple to audit; it needs attributes alongside it to say when and from where."),
  T("what-is-conditional-access", "Conditional access", "Access control", CTX, "Access decided by conditions evaluated at the moment of the request: device state, location, network, time and risk, alongside who is asking. A policy engine is what evaluates them."),
  T("what-is-geolocation-based-access", "Geolocation-based access", "Access control", CTX, "Allowing or refusing access according to where the request comes from, by IP or device location. Useful as one signal; never as the only one, because location is easy to spoof and easy to be legitimately wrong about."),
  T("what-is-broken-access-control-vulnerability-and-how-to-prevent-it", "Broken access control", "Access control", CTX, "The class of flaw where an application fails to enforce what a user may do, so changing an ID in a URL or calling an admin endpoint works. Prevented by deny-by-default authorisation checked on the server for every request."),
  T("authentication-vs-authorization", "Authentication vs authorisation", "Access control", CTX, "Authentication proves who you are; authorisation decides what you may do. Confusing the two is how a valid login ends up with far more reach than it should."),
  T("what-is-broken-function-level-authorisation-bfla", "Broken function-level authorisation (BFLA)", "Access control", CTX, "An API flaw where a regular user can call functions meant for another role, usually an administrative one, because the check exists in the interface and not in the API."),
  T("what-is-broken-object-level-authorisation-bola-and-how-to-fix-it", "Broken object-level authorisation (BOLA)", "Access control", CTX, "An API flaw where a user can read or change objects that belong to someone else by changing an identifier. Fixed by checking ownership on every object access, server-side, without exception."),

  /* ---------- Privileged access ---------- */
  T("what-are-privileged-accounts", "Privileged accounts", "Privileged access", PAM, "Accounts that can change systems rather than just use them: administrators, root, service accounts, database owners. The accounts an attacker wants most and an auditor asks about first."),
  T("what-is-privileged-access-management-pam", "Privileged access management (PAM)", "Privileged access", PAM, "Controlling, recording and reviewing what privileged accounts do: vaulting credentials, brokering sessions, recording them and expiring the grant. The session, not the password, becomes the unit of control."),
  T("what-is-privileged-identity-management-pim", "Privileged identity management (PIM)", "Privileged access", PAM, "Granting elevated rights for a window of time on request, with approval and a record, instead of leaving them permanently attached to an account."),
  T("privilege-elevation-and-delegation-management", "Privilege elevation and delegation", "Privileged access", PAM, "Letting a standard user run a specific privileged action, or delegating a slice of an administrator's rights, without handing over the whole account."),
  T("what-is-least-privilege-access", "Least privilege", "Privileged access", PAM, "Every person, device and process gets the minimum access the task needs, for the time it needs it. The principle underneath Zero Trust; a per-application session is what it looks like in practice."),
  T("what-is-privileged-remote-access", "Privileged remote access", "Privileged access", PAM, "Administrators and vendors reaching servers, databases and consoles from outside, under harder gates and with the session recorded. The case where a network-level VPN is most dangerous and a brokered session most useful."),
  T("what-is-privileged-session-management", "Privileged session management", "Privileged access", PAM, "Brokering, monitoring and recording sessions on sensitive systems so that what an administrator did is a replayable record rather than a reconstruction."),

  /* ---------- VPN, network & Zero Trust ---------- */
  T("what-is-a-vpn", "Virtual private network (VPN)", "VPN, network & Zero Trust", VPN, "An encrypted tunnel that puts a remote device on a private network as if it were plugged in. It protects the traffic in transit and, as a side effect, hands the device the whole network. That second part is the problem Zero Trust exists to remove."),
  T("what-is-a-business-vpn", "Business VPN", "VPN, network & Zero Trust", VPN, "A VPN run by an organisation for its people rather than a consumer privacy product. Same tunnel, same network-level grant, plus a concentrator that must listen on the public internet."),
  T("what-is-enterprise-vpn", "Enterprise VPN", "VPN, network & Zero Trust", VPN, "Business VPN at scale: hardware sized for peaks, refreshed on cycles, and a route onto the network for every connected device. The category being replaced by per-application access."),
  T("what-is-site-to-site-vpn", "Site-to-site VPN", "VPN, network & Zero Trust", VPN, "A permanent tunnel joining two networks, typically two offices or an office and a cloud. Reasonable between infrastructure; the wrong tool for people, who need an application, not a network."),
  T("what-is-a-vpn-passthrough", "VPN passthrough", "VPN, network & Zero Trust", VPN, "A router feature that lets VPN protocols traverse network address translation. A reminder that the traditional tunnel was designed around network plumbing, not identity."),
  T("what-is-remote-access-vpn", "Remote-access VPN", "VPN, network & Zero Trust", VPN, "The VPN a remote worker dials into to reach the office network. The file share, the internal app, the RDP host: Zero Trust access serves all of them without the network membership."),
  T("what-is-always-on-vpn", "Always-on VPN", "VPN, network & Zero Trust", { to: "/zero-trust-features/always-on/", toLabel: "Always-On Connectivity" }, "A tunnel that comes up when the device boots, before anyone logs in, so managed machines are always reachable by IT. The Zero Trust version does the same off a device certificate, with no network exposed."),
  T("overview-of-ztna-vs-vpn", "ZTNA vs VPN", "VPN, network & Zero Trust", VPN, "A VPN grants a network; ZTNA grants an application. That one difference decides lateral movement, internet exposure, latency and how hardware is bought. The comparison is architectural, not a feature list."),
  T("what-is-zero-trust", "Zero Trust", "VPN, network & Zero Trust", ZT, "A security model that assigns no implicit trust to any user or device, verifies every request continuously, and grants the least access the task needs. Not a product: a set of principles a platform enforces."),
  T("what-is-zero-trust-network-access-ztna", "Zero Trust Network Access (ZTNA)", "VPN, network & Zero Trust", ZTNA, "The access technology that implements Zero Trust for private applications: verify the person and the device, then connect them to the one application requested through a tunnel scoped to it. The network stays invisible."),
  T("what-is-network-security", "Network security", "VPN, network & Zero Trust", ZTNA, "Protecting the integrity and reachability of a network and what runs on it. Its perimeter version assumed inside meant safe; its Zero Trust version assumes nothing and verifies each request."),
  T("what-is-network-segmentation", "Network segmentation", "VPN, network & Zero Trust", ZTNA, "Dividing a network into zones so that a breach in one cannot reach the others. Micro-segmentation takes it to the application, and per-application access takes it to the session."),
  T("what-is-an-it-infrastructure-security", "IT infrastructure security", "VPN, network & Zero Trust", ZTNA, "Securing the servers, networks, endpoints and cloud resources an organisation runs on. In a Zero Trust design the first control is that none of it is reachable until a request has been verified."),

  /* ---------- Cloud security ---------- */
  T("what-is-a-cloud-access-security-broker-casb", "Cloud access security broker (CASB)", "Cloud security", CLOUD, "A control point between users and SaaS that discovers, monitors and governs cloud application use, shadow IT included. It answers what people do inside SaaS; access control answers whether they get there."),
  T("what-is-a-cloud-proxy", "Cloud proxy", "Cloud security", CLOUD, "A hosted intermediary that traffic passes through for inspection or policy. Useful for web filtering; it also means a vendor sees the traffic, which is what a split-plane design avoids."),
  T("what-is-a-multi-tenant-cloud", "Multi-tenant cloud", "Cloud security", CLOUD, "One platform serving many customers on shared infrastructure, with isolation enforced in software. Standard for SaaS; the questions to ask are how tenants are separated and whose data transits what."),
  T("what-is-cloud-network-security", "Cloud network security", "Cloud security", CLOUD, "Protecting the virtual networks, gateways and connections inside a cloud estate. Security groups and private endpoints on one side; identity-based access to the workloads on the other."),
  T("what-is-cloud-workload-security", "Cloud workload security", "Cloud security", CLOUD, "Securing the running things (VMs, containers, functions) rather than the network around them. Access to the workload's management plane is where identity-based control matters most."),
  T("what-is-hybrid-cloud-security", "Hybrid cloud security", "Cloud security", CLOUD, "One security model across on-premise and cloud so that policy, identity and logging do not fork when a workload moves. An access layer above the hosting decision is how the model stays single."),
  T("what-is-the-shared-responsibility-model", "Shared responsibility model", "Cloud security", CLOUD, "The split between what a cloud provider secures and what the customer must: the provider runs the infrastructure, the customer decides who may reach what runs on it. Access control is always on the customer's side of the line."),

  /* ---------- Endpoint & threats ---------- */
  T("what-is-endpoint-security", "Endpoint security", "Endpoint & threats", POST, "Protecting laptops, phones and servers from compromise, and knowing their state. In an access decision the endpoint's posture is evidence, not an afterthought: disk encryption, patch level, running protection."),
  T("what-is-advanced-endpoint-protection", "Advanced endpoint protection", "Endpoint & threats", POST, "Endpoint defence that goes beyond signature antivirus: behavioural detection, exploit prevention, response. Its status is one of the checks an access platform can read before granting a session."),
  T("what-is-next-generation-endpoint-security", "Next-generation endpoint security", "Endpoint & threats", POST, "The marketing name for the same shift, from known-bad signatures to behaviour and response. Whatever it is called, whether it is running and current is a posture check."),
  T("what-is-endpoint-management", "Endpoint management", "Endpoint & threats", POST, "Configuring, patching and inventorying devices at scale, typically through MDM or a management agent. Access control complements it by reading the result: a device that fails policy reaches less."),
  T("why-is-endpoint-hardening-essential-for-cybersecurity", "Endpoint hardening", "Endpoint & threats", POST, "Reducing what a device exposes: disabling what is not needed, enforcing encryption, keeping it patched. Hardening lowers the chance of compromise; posture checks make the hardening a condition of access."),
  T("what-is-advanced-threat-protection", "Advanced threat protection", "Endpoint & threats", EP, "Defences aimed at targeted, evasive attacks rather than commodity malware. Zero Trust reduces what such an attack can reach once it lands, which is the part detection cannot promise."),
  T("what-is-malware", "Malware", "Endpoint & threats", EP, "Software written to harm: viruses, worms, trojans, spyware, ransomware. The access-control answer is containment: an infected device reaches one application, not a network."),
  T("what-are-ransomware-attacks", "Ransomware", "Endpoint & threats", EP, "Malware that encrypts data and demands payment for the key, usually spreading laterally first. Removing the lateral path is what limits a single infection to a single machine: no network membership, and one session per application."),

  /* ---------- Data protection & web ---------- */
  T("what-is-data-loss-prevention", "Data loss prevention (DLP)", "Data protection & web", EP, "Controls that stop sensitive data leaving where it belongs: blocked copy, download and upload, and watermarked screens. They work best at the point of use, which is the session and the tab."),
  T("how-to-implement-data-loss-prevention-strategy", "DLP strategy", "Data protection & web", EP, "Classify what matters, decide where it may go, enforce at the points where it could leave, and log what was refused. The enforcement points that work on unmanaged devices are the session and the browser."),
  T("what-is-exact-data-match-edm", "Exact data match (EDM)", "Data protection & web", EP, "A DLP technique that fingerprints specific records, a customer table or an account list, so only those exact values trigger a rule rather than anything that looks like a number."),
  T("what-is-a-data-breach", "Data breach", "Data protection & web", COMP, "Unauthorised access to or disclosure of protected data. Most breaches are a credential plus a reachable path; Zero Trust attacks the path, and the log is what tells you the scope afterwards."),
  T("what-is-url-filtering", "URL filtering", "Data protection & web", SEB, "Allowing or refusing web destinations by address or category. Enforced in the browser it applies before a request leaves the device, on any network, including the one at home."),
  T("what-is-web-content-filtering", "Web content filtering", "Data protection & web", SEB, "Blocking web content by category or type rather than by address alone. A governed browser applies it per user and per policy, without routing the traffic through a proxy first."),
  T("what-is-web-filtering", "Web filtering", "Data protection & web", SEB, "The general term for controlling which web resources can be reached. Historically a network appliance; increasingly a property of the browser, where the policy travels with the person."),
  T("what-is-greylisting", "Greylisting", "Data protection & web", SEB, "Temporarily deferring an unknown sender or destination and allowing it only if it retries or is later classified. In web filtering it is the middle state between allow-list and block-list."),
  T("what-is-virtual-desktop-infrastructure", "Virtual desktop infrastructure (VDI)", "Data protection & web", VDI, "Hosting whole desktops on servers and streaming them to users. Bought for control, paid for in farms and latency; when the goal is a governed application rather than a whole desktop, publishing the application is the lighter answer."),
  T("what-is-a-devsecops", "DevSecOps", "Data protection & web", DEV, "Building security into the development pipeline rather than checking for it at the end. Access to the toolchain (repositories, CI, staging, production) is the part an access platform governs."),
  T("secure-by-design-for-regulatory-compliance", "Secure by design", "Data protection & web", COMP, "Making security a property of the architecture so that compliance follows from how the system works rather than from controls bolted on later. A split plane, a drop-all gateway and a session log are secure-by-design decisions that also answer audit clauses."),
];

export const GLOSSARY_CATS: GlossaryCat[] = [
  "Authentication & MFA",
  "Single sign-on & federation",
  "Identity & directories",
  "Provisioning & lifecycle",
  "Access control",
  "Privileged access",
  "VPN, network & Zero Trust",
  "Cloud security",
  "Endpoint & threats",
  "Data protection & web",
];
