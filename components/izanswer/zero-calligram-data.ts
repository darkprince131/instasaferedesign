/* zero-calligram-data.ts — GENERATED. Do not hand-edit.

   Source: prototypes/calligram/gen_zero.py — run it from the repo root
   after changing a word or a proportion. Every knob, and the reasoning
   behind each one, is documented there.

   THE WORDMARK AS AN OBJECT. A ZERO whose only substance is the
   vocabulary of the model, resting on a pedestal that spells TRUST in
   big pixels and stands on the hero's bottom edge.

   The zero is the scan lines of a superellipse ring: outer half-axes
   180 x 300, counter 83 x 219 (walls of
   97 against a 166-wide hole), exponents
   2.9 and 2.7, 23px rows. Solving it here rather than in
   the browser means the shape cannot drift between renders.

   Each word is drawn with `textLength` set to its slot width, which is
   what makes the ring read as a letterform rather than as ragged type.
   `f` is the font size that puts the word's natural width near that
   target; it comes from the MEAN length of the two words in the slot,
   because one box has to hold both states without resizing
   mid-scramble. The ring is set in Geist Mono at 0.6 em advance.

   The pedestal is 84 cells of 21 units on a
   19-column grid, drawn 18.8
   units square so a hairline of ground shows between them. It is
   399 wide against the zero's 360: a base
   narrower than what it carries reads as a stem rather than a plinth.
   ============================================================ */

export type CalligramSlot = {
  /** centre of the word box, viewBox units */
  x: number;
  y: number;
  /** the box width the word is stretched to */
  w: number;
  /** font size chosen so the stretch stays gentle */
  f: number;
  /** resting word: the Zero Trust model's vocabulary */
  a: string;
  /** hovered word: who enforces it */
  b: string;
};

/** Top-left of one pedestal pixel. */
export type CalligramPixel = { x: number; y: number };

export const CALLIGRAM_VB = { w: 423, h: 783 } as const;

/** Side of one drawn pedestal pixel (the grid pitch less its hairline). */
export const CALLIGRAM_CELL = 18.8;

export const CALLIGRAM_PIXELS: CalligramPixel[] = [
  { x: 12.0, y: 615.0 },
  { x: 33.0, y: 615.0 },
  { x: 54.0, y: 615.0 },
  { x: 96.0, y: 615.0 },
  { x: 117.0, y: 615.0 },
  { x: 180.0, y: 615.0 },
  { x: 222.0, y: 615.0 },
  { x: 264.0, y: 615.0 },
  { x: 285.0, y: 615.0 },
  { x: 306.0, y: 615.0 },
  { x: 348.0, y: 615.0 },
  { x: 369.0, y: 615.0 },
  { x: 390.0, y: 615.0 },
  { x: 33.0, y: 636.0 },
  { x: 96.0, y: 636.0 },
  { x: 138.0, y: 636.0 },
  { x: 180.0, y: 636.0 },
  { x: 222.0, y: 636.0 },
  { x: 264.0, y: 636.0 },
  { x: 369.0, y: 636.0 },
  { x: 33.0, y: 657.0 },
  { x: 96.0, y: 657.0 },
  { x: 117.0, y: 657.0 },
  { x: 180.0, y: 657.0 },
  { x: 222.0, y: 657.0 },
  { x: 264.0, y: 657.0 },
  { x: 285.0, y: 657.0 },
  { x: 306.0, y: 657.0 },
  { x: 369.0, y: 657.0 },
  { x: 33.0, y: 678.0 },
  { x: 96.0, y: 678.0 },
  { x: 138.0, y: 678.0 },
  { x: 180.0, y: 678.0 },
  { x: 222.0, y: 678.0 },
  { x: 306.0, y: 678.0 },
  { x: 369.0, y: 678.0 },
  { x: 33.0, y: 699.0 },
  { x: 96.0, y: 699.0 },
  { x: 138.0, y: 699.0 },
  { x: 180.0, y: 699.0 },
  { x: 201.0, y: 699.0 },
  { x: 222.0, y: 699.0 },
  { x: 264.0, y: 699.0 },
  { x: 285.0, y: 699.0 },
  { x: 306.0, y: 699.0 },
  { x: 369.0, y: 699.0 },
  { x: 12.0, y: 741.0 },
  { x: 33.0, y: 741.0 },
  { x: 54.0, y: 741.0 },
  { x: 75.0, y: 741.0 },
  { x: 96.0, y: 741.0 },
  { x: 117.0, y: 741.0 },
  { x: 138.0, y: 741.0 },
  { x: 159.0, y: 741.0 },
  { x: 180.0, y: 741.0 },
  { x: 201.0, y: 741.0 },
  { x: 222.0, y: 741.0 },
  { x: 243.0, y: 741.0 },
  { x: 264.0, y: 741.0 },
  { x: 285.0, y: 741.0 },
  { x: 306.0, y: 741.0 },
  { x: 327.0, y: 741.0 },
  { x: 348.0, y: 741.0 },
  { x: 369.0, y: 741.0 },
  { x: 390.0, y: 741.0 },
  { x: 12.0, y: 762.0 },
  { x: 33.0, y: 762.0 },
  { x: 54.0, y: 762.0 },
  { x: 75.0, y: 762.0 },
  { x: 96.0, y: 762.0 },
  { x: 117.0, y: 762.0 },
  { x: 138.0, y: 762.0 },
  { x: 159.0, y: 762.0 },
  { x: 180.0, y: 762.0 },
  { x: 201.0, y: 762.0 },
  { x: 222.0, y: 762.0 },
  { x: 243.0, y: 762.0 },
  { x: 264.0, y: 762.0 },
  { x: 285.0, y: 762.0 },
  { x: 306.0, y: 762.0 },
  { x: 327.0, y: 762.0 },
  { x: 348.0, y: 762.0 },
  { x: 369.0, y: 762.0 },
  { x: 390.0, y: 762.0 },
];

export const CALLIGRAM_SLOTS: CalligramSlot[] = [
  { x: 157.0, y: 24.0, w: 102.9, f: 13.7, a: "CONDITIONAL", b: "ON-PREM OPTION" },
  { x: 266.0, y: 24.0, w: 102.9, f: 14.3, a: "ENTITLEMENT", b: "6 MFA METHODS" },
  { x: 145.0, y: 47.0, w: 127.1, f: 15.1, a: "PERIMETERLESS", b: "202 EVENT TYPES" },
  { x: 278.0, y: 47.0, w: 127.1, f: 15.1, a: "ALWAYS VERIFY", b: "8 AUTH PROFILES" },
  { x: 137.4, y: 70.0, w: 142.3, f: 14.8, a: "LEAST PRIVILEGE", b: "BEST RELATIONSHIP" },
  { x: 285.6, y: 70.0, w: 142.3, f: 16.4, a: "AUTHENTICATION", b: "USERS RECOMMEND" },
  { x: 113.5, y: 93.0, w: 115.7, f: 14.3, a: "ZERO STANDING", b: "HIGH PERFORMER" },
  { x: 309.5, y: 93.0, w: 115.7, f: 14.3, a: "SESSION TOKEN", b: "7 SIEM FORMATS" },
  { x: 100.8, y: 116.0, w: 105.9, f: 13.6, a: "PASSWORDLESS", b: "21 RULE COMBOS" },
  { x: 322.2, y: 116.0, w: 105.9, f: 13.6, a: "REVOKE·GRANT", b: "SESSION RECORD" },
  { x: 93.3, y: 139.0, w: 102.0, f: 14.2, a: "NEVER TRUST", b: "SINGLE PACKET" },
  { x: 329.7, y: 139.0, w: 102.0, f: 14.2, a: "SCOPE·CLAIM", b: "MADE IN INDIA" },
  { x: 88.3, y: 162.0, w: 100.0, f: 14.5, a: "ALLOW·DENY", b: "ZERO EXPOSURE" },
  { x: 334.7, y: 162.0, w: 100.0, f: 14.5, a: "FIDO2·TOTP", b: "RESELLER·MSSP" },
  { x: 84.8, y: 185.0, w: 98.8, f: 15.7, a: "AGENTLESS", b: "STEP-UP AUTH" },
  { x: 338.2, y: 185.0, w: 98.8, f: 15.7, a: "DIRECTORY", b: "TRUST ENGINE" },
  { x: 82.5, y: 208.0, w: 98.0, f: 15.6, a: "BIOMETRIC", b: "8 DB DRIVERS" },
  { x: 340.5, y: 208.0, w: 98.0, f: 15.6, a: "BLACKENED", b: "AUDIT TRAILS" },
  { x: 81.1, y: 231.0, w: 97.5, f: 16.3, a: "SAML·SCIM", b: "ONE CONSOLE" },
  { x: 341.9, y: 231.0, w: 97.5, f: 16.3, a: "AUDIT LOG", b: "GEO-BINDING" },
  { x: 80.4, y: 254.0, w: 97.2, f: 17.1, a: "VALIDATE", b: "RBI ALIGNED" },
  { x: 342.6, y: 254.0, w: 97.2, f: 18.0, a: "IMPLICIT", b: "ON-PREMISE" },
  { x: 80.1, y: 277.0, w: 97.0, f: 18.0, a: "DROP-ALL", b: "DATA PLANE" },
  { x: 342.9, y: 277.0, w: 97.0, f: 19.0, a: "POSTURE", b: "CLIENTLESS" },
  { x: 80.0, y: 300.0, w: 97.0, f: 19.0, a: "SEGMENT", b: "ONE POLICY" },
  { x: 343.0, y: 300.0, w: 97.0, f: 19.0, a: "ENCRYPT", b: "ZTNA + IAM" },
  { x: 80.1, y: 323.0, w: 97.0, f: 19.0, a: "SESSION", b: "RISK-BASED" },
  { x: 342.9, y: 323.0, w: 97.0, f: 19.0, a: "GATEWAY", b: "SINCE 2012" },
  { x: 80.4, y: 346.0, w: 97.2, f: 18.0, a: "EXPLICIT", b: "AIR-GAPPED" },
  { x: 342.6, y: 346.0, w: 97.2, f: 18.0, a: "IDENTITY", b: "GEM LISTED" },
  { x: 81.1, y: 369.0, w: 97.5, f: 17.1, a: "GEOFENCE", b: "SIEM EXPORT" },
  { x: 341.9, y: 369.0, w: 97.5, f: 17.1, a: "WORKLOAD", b: "AUDIT READY" },
  { x: 82.5, y: 392.0, w: 98.0, f: 16.3, a: "PROVISION", b: "7 APP TYPES" },
  { x: 340.5, y: 392.0, w: 98.0, f: 16.3, a: "LDAP·OIDC", b: "SPLIT PLANE" },
  { x: 84.8, y: 415.0, w: 98.8, f: 15.7, a: "ASSERTION", b: "ZTNA GATEWAY" },
  { x: 338.2, y: 415.0, w: 98.8, f: 15.7, a: "PRIVILEGE", b: "IDP BUILT IN" },
  { x: 88.3, y: 438.0, w: 100.0, f: 15.9, a: "AUTHORISE", b: "BEST SUPPORT" },
  { x: 334.7, y: 438.0, w: 100.0, f: 15.9, a: "PERIMETER", b: "NIST 800-207" },
  { x: 93.3, y: 461.0, w: 102.0, f: 14.8, a: "CREDENTIAL", b: "FAST 50 INDIA" },
  { x: 329.7, y: 461.0, w: 102.0, f: 14.8, a: "CONTINUOUS", b: "CONTROL PLANE" },
  { x: 100.8, y: 484.0, w: 105.9, f: 13.6, a: "DEVICE TRUST", b: "DIRECTORY SYNC" },
  { x: 322.2, y: 484.0, w: 105.9, f: 13.6, a: "JUST IN TIME", b: "DEVICE BINDING" },
  { x: 113.5, y: 507.0, w: 115.7, f: 14.3, a: "POLICY ENGINE", b: "EASIEST TO USE" },
  { x: 309.5, y: 507.0, w: 115.7, f: 14.8, a: "MICROSEGMENT", b: "DEPLOY IN DAYS" },
  { x: 137.4, y: 530.0, w: 142.3, f: 16.4, a: "REVOKE ON EXIT", b: "MOMENTUM LEADER" },
  { x: 285.6, y: 530.0, w: 142.3, f: 16.4, a: "TUNNEL PER APP", b: "FIVE CONTINENTS" },
  { x: 145.0, y: 553.0, w: 127.1, f: 15.1, a: "RADIUS·TACACS", b: "144 NAMED RULES" },
  { x: 278.0, y: 553.0, w: 127.1, f: 15.1, a: "TRUST NOTHING", b: "11 REPORT TYPES" },
  { x: 157.0, y: 576.0, w: 102.9, f: 14.3, a: "CERTIFICATE", b: "FAST 500 APAC" },
  { x: 266.0, y: 576.0, w: 102.9, f: 14.3, a: "ATTESTATION", b: "PRIVACY FIRST" },
];
