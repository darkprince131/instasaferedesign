/* ============================================================
   SSO FAQ — the single source for both the rendered thread and the
   route's FAQPage JSON-LD.

   ▸ WHY IT IS A MODULE OF ITS OWN ◂ the route is a server component
   and SsoOrange is a client one. Keeping the array here lets the
   route build the structured data from the same nine entries the
   page renders, instead of a second copy that drifts.

   ▸ THE OLD FAQ ANSWERED NOTHING TO A CRAWLER ◂ the previous sub-line
   was "our assistant answers on the spot", and ChatFaq only paints an
   answer after a click. The answers are in the HTML now, and the
   route emits FAQPage markup over them.
   ============================================================ */

export type QA = { q: string; a: string };

export const SSO_FAQ: QA[] = [
  {
    q: "What is single sign-on (SSO)?",
    a: "SSO lets a user sign in once to a trusted identity provider and then open many applications without signing in again. Each application trusts a signed message from the identity provider — usually a SAML assertion or an OpenID Connect token — instead of keeping its own password for that user.",
  },
  {
    q: "Isn't one login a single point of failure?",
    a: "It concentrates risk in one place, which is exactly why that place gets defended properly. With SSO you protect one sign-in with MFA and a device check, instead of trying to protect dozens of separate passwords you cannot see. The US federal Zero Trust strategy takes the same view: it directs agencies to use centralised identity systems with strong MFA.",
  },
  {
    q: "What is the difference between SAML and OpenID Connect?",
    a: "Both let an application trust a sign-in that happened somewhere else. SAML 2.0 is the older, XML-based standard that most business SaaS speaks. OpenID Connect is newer, built on OAuth 2.0, and is what modern web and mobile applications expect. InstaSafe supports both, and runs SAML in both directions — as your identity provider, or as a service provider behind the one you already have.",
  },
  {
    q: "Which applications work with InstaSafe SSO?",
    a: "Any application that speaks SAML 2.0 or OpenID Connect, which in practice is most business software: Microsoft 365, Google Workspace, Salesforce, Workday, ServiceNow, SAP SuccessFactors, GitLab, AWS, and your own internal web apps. More than 800 have already been set up. Applications with their own integration page are the ones where setup has a wrinkle worth writing down.",
  },
  {
    q: "Can InstaSafe work with our existing identity provider?",
    a: "Yes. InstaSafe integrates with the identity providers already in use — Microsoft Entra ID (Azure AD), Okta, Google Workspace, ADFS and other SAML providers — and users can be onboarded from there, so there is no migration. Your provider keeps signing people in; InstaSafe adds the device check and the Zero Trust access decision before any application opens. If you have no identity provider, InstaSafe can be one.",
  },
  {
    q: "What happens when someone leaves the company?",
    a: "Disable the user once and they can no longer sign in to any connected application. Private applications reached through InstaSafe go further: the connection is cut immediately, so a session already open on the other side of the gateway stops there and then, rather than running until a token expires.",
  },
  {
    q: "Does the sign-in step up automatically when something looks risky?",
    a: "On the groups where you have configured a risk profile, yes: an unusual device, location, time or network can send the request for another factor, a narrower session, or a refusal with the reason named. Without a risk profile the sign-in is rule-based — the required factor comes from the group, the application and the device.",
  },
  {
    q: "Can InstaSafe SSO run on-premises?",
    a: "Yes. The identity service runs as SaaS, and it also runs on-premises or in your own private cloud, which is how regulated customers who cannot send authentication outside their own data centre deploy it.",
  },
  {
    q: "Does SSO work for firewalls and switches?",
    a: "Network devices do not support single sign-on, but they can check administrators against InstaSafe over RADIUS or TACACS+. The administrator signs in with the same account, the same groups and the same MFA used everywhere else, and every session lands in the same log. On TACACS+ you can authorise individual commands as well as the session.",
  },
];
