/* ============================================================
   FAQ — the single source for both the rendered thread and the
   route's FAQPage JSON-LD. It lives in its own module so the
   server route can import it without pulling MfaPage's client
   boundary across; two copies of an FAQ is how the markup and the
   rendered page drift apart.
   ============================================================ */
export const MFA_FAQ: { q: string; a: string }[] = [
  {
    q: "What is multi-factor authentication (MFA)?",
    a: "MFA is a sign-in method that requires two or more independent proofs of identity — a password plus a code from a phone, or a tap on a security key. If one factor is stolen, the attacker still cannot sign in.",
  },
  {
    q: "What is the difference between MFA and 2FA?",
    a: "2FA always uses exactly two factors. MFA uses two or more, and lets an administrator choose which factors to require for each user, application or situation. 2FA is a type of MFA.",
  },
  {
    q: "Which MFA method is the most secure?",
    a: "Security keys and passkeys built on FIDO2 / WebAuthn, because they only answer the real sign-in domain and cannot be phished. Push approval and authenticator apps come next. SMS codes are the weakest and are best kept as a fallback for users with no smartphone.",
  },
  {
    q: "Can MFA work without mobile signal or internet?",
    a: "Yes. The authenticator app generates a code on the phone from the current time, so it needs no signal, no data and no Wi-Fi. A fresh code appears every 30 seconds, which makes it the practical factor for plants, warehouses and remote sites.",
  },
  {
    q: "Can I add MFA to the Windows login?",
    a: "Yes. InstaSafe adds a second factor to the Windows sign-in screen for both domain and local accounts. Because the agent brings the tunnel up before sign-in, a remote laptop can still complete a domain logon from outside the office. Windows is the OS logon we cover; macOS and Linux users get MFA at the applications and the directory instead.",
  },
  {
    q: "How do I add MFA to firewalls, switches and VPNs?",
    a: "Point the device's RADIUS or TACACS+ authentication at InstaSafe. Administrators then get a second-factor prompt when they open the device console, and on TACACS+ you can authorise individual commands as well as the session.",
  },
  {
    q: "Does InstaSafe MFA work with my existing directory?",
    a: "Yes. Users and groups are read from the directory you already run — Active Directory, Azure AD (Microsoft Entra ID), Google Workspace or an LDAP server — so there is no second list of people to maintain. Applications wired straight into AD, LDAP, ADFS or Kerberos get the factor at the directory, without being modified.",
  },
  {
    q: "Does MFA step up automatically when a login looks risky?",
    a: "On the groups where you have configured a risk profile, yes: an unusual device, location, time or network sends the request for another factor, a reduced session, or a refusal with the reason named. Without a risk profile, MFA is rule-based — the factor comes from the group, the application and the device.",
  },
  {
    q: "Is SMS OTP still safe to use?",
    a: "SMS codes are better than a password alone, but they can be redirected through a SIM swap. Use SMS for users who have no smartphone, and an authenticator app, push or a security key for everyone else — especially administrators.",
  },
];
