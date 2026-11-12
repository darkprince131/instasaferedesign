# /multifactor-authentication — fallback snapshot (2026-11-10)

Byte-for-byte copies of every file touched by the MFA page rewrite of
2026-11-10, taken immediately before the first edit. The `.bak`
extension keeps them out of TypeScript's program and out of the Next
build; nothing imports them.

The snapshot is the state at commit `fdec3ca`.

## What the rewrite changed

Copy, section order and three new sections on /multifactor-authentication/.
No existing component's markup or mechanism was changed — the rewrite
re-cargoes them. New: `MfaRank` (most-secure-method ladder), an
adaptive-MFA section running the contextual-access `DecisionFlow`, a
customer-story section on `IzTestimonial`, and a `ChatFaq` FAQ with
FAQPage JSON-LD.

## Reverting

| Snapshot | Restores to |
| --- | --- |
| `page.tsx.bak` | `app/multifactor-authentication/page.tsx` |
| `MfaPage.tsx.bak` | `components/izpages/mfa/MfaPage.tsx` |
| `MfaMethods.tsx.bak` | `components/izpages/mfa/MfaMethods.tsx` |
| `mfa.css.bak` | `components/izpages/mfa/mfa.css` |
| `quickscan.data.ts.bak` | `components/izpages/pro/quickscan.data.ts` |
| `ExplodedLaptop.tsx.bak` | `components/iz-fx/ExplodedLaptop.tsx` |

Full revert, from the repository root:

```bash
D=docs/fallback/mfa-2026-11-10
cp $D/page.tsx.bak            app/multifactor-authentication/page.tsx
cp $D/MfaPage.tsx.bak         components/izpages/mfa/MfaPage.tsx
cp $D/MfaMethods.tsx.bak      components/izpages/mfa/MfaMethods.tsx
cp $D/mfa.css.bak             components/izpages/mfa/mfa.css
cp $D/quickscan.data.ts.bak   components/izpages/pro/quickscan.data.ts
cp $D/ExplodedLaptop.tsx.bak  components/iz-fx/ExplodedLaptop.tsx
rm -f components/izpages/mfa/MfaRank.tsx
```

`MfaRank.tsx` is new, so a revert deletes it rather than restoring it.

Two of these files are shared, so a revert reaches beyond this page:

- **`ExplodedLaptop.tsx`** is also used on `/dev/laptop` and by
  `/multifactor-authentication/windows-login/`. The rewrite only
  replaced the 24 callout labels (the fabricated `FAN RPM OK`,
  `CHASSIS INTEGRITY`, `MIC ARRAY OK` and the macOS-version `OS 14.2`)
  with the real device-posture checks the posture page already lists.
  Reverting puts the fabricated labels back on every page that draws
  the laptop.
- **`quickscan.data.ts`** holds `POSTURE_SPECS` and `BINDING_SPECS`
  alongside `MFA_SPECS`. Only `MFA_SPECS` was edited, but a file-level
  revert rolls the whole file back.
