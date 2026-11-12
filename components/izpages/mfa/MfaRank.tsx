/* ============================================================
   MfaRank — "which method is most secure?", as a ladder.

   ▸ WHY A LADDER AND NOT A TABLE ◂
   The question has one shape: the methods are not equal, and the
   reader wants to know where the one they already run sits. A table
   invites a feature-by-feature comparison, which is the wrong
   question — nobody is choosing between SMS and a security key on
   capability. A descending ladder answers the asked question in one
   look: four tiers, strongest at the top, and the method you run is
   on one of them.

   ▸ THE METER IS THE ONLY GRAPHIC ◂ each rung carries a bar whose
   width drops down the ladder. The top bar is the page's one orange
   focal; the rest are hairline, so the eye lands on the tier we are
   actually recommending rather than reading four competing colours.
   The widths are editorial, not a measurement, so the bars are
   aria-hidden and every rung states its reason in words.

   ▸ NO INDEX NUMBERS ◂ the tiers are named, not numbered. "01
   Phishing-resistant" next to "2 factors" reads as one number; see
   docs/no-index-numbers-rule.md. The <ol> carries the ordering for
   assistive tech without printing it.

   ▸ THE SOURCE IS CITED ON PURPOSE ◂ the tiering is CISA's, not
   ours, and a security buyer's own team already works from it. A
   vendor ranking its own factors is marketing; the same ranking with
   the agency's name on it is something they can forward internally.
   ============================================================ */

const RUNGS = [
  {
    tier: "Phishing-resistant",
    fill: 100,
    methods: "Security key · Passkey",
    sub: "FIDO2 / WebAuthn",
    why: "The key is bound to the real sign-in domain and checks where the request came from before it answers. A convincing replica of your login page gets nothing, because it is not the origin the key was registered against.",
  },
  {
    tier: "Strong",
    fill: 70,
    methods: "Push approval · Biometric",
    sub: "Enrolled device required",
    why: "The attacker has the password and still needs the handset in the user's pocket or the finger on the reader. What it does not stop on its own is a user who taps approve on a prompt they did not start.",
  },
  {
    tier: "Workable",
    fill: 48,
    methods: "Authenticator app",
    sub: "TOTP, offline",
    why: "The code is generated on the phone rather than sent to it, so there is no message to intercept and no network to depend on. It can still be read out to someone who asks for it convincingly.",
  },
  {
    tier: "Last resort",
    fill: 24,
    methods: "SMS OTP · Email OTP",
    sub: "Interceptable",
    why: "A code in transit can be redirected: a SIM swap moves the number, a forwarded mailbox moves the message. Far better than a password alone, and the right answer for a user with no smartphone — not the right answer for an administrator.",
  },
];

export function MfaRank() {
  return (
    <div className="mfr">
      <ol className="mfr-ladder">
        {RUNGS.map((r, i) => (
          <li className={`mfr-rung${i === 0 ? " is-top" : ""}`} key={r.tier}>
            <div className="mfr-tier">
              <span className="mfr-name">{r.tier}</span>
              <span className="mfr-sub">{r.sub}</span>
              <span className="mfr-meter" aria-hidden="true">
                <i style={{ ["--fill" as string]: `${r.fill}%` } as React.CSSProperties} />
              </span>
            </div>
            <div className="mfr-body">
              <b className="mfr-methods">{r.methods}</b>
              <p className="mfr-why">{r.why}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mfr-src">
        Tiering follows the US Cybersecurity and Infrastructure Security Agency&apos;s guidance on phishing-resistant
        MFA.{" "}
        <a
          href="https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read CISA&apos;s fact sheet
        </a>
      </p>
    </div>
  );
}
