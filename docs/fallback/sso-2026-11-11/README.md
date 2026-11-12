# /zero-trust-features/single-sign-on — fallback snapshot (2026-11-11)

Byte-for-byte copies of every file touched by the SSO page rewrite of
2026-11-11, taken immediately before the first edit. The `.bak`
extension keeps them out of TypeScript's program and out of the Next
build; nothing imports them. `sso-page-draft-2026-11-10.html.ref` is
the marketing draft the rewrite was written against, kept so the
answers below can be read next to the questions they answer.

## Reverting

| Snapshot | Restores to |
| --- | --- |
| `page.tsx.bak` | `app/zero-trust-features/single-sign-on/page.tsx` |
| `SsoOrange.tsx.bak` | `components/izpages/sso/SsoOrange.tsx` |
| `SsoScenes.tsx.bak` | `components/izpages/sso/SsoScenes.tsx` |
| `SsoProtocolSlider.tsx.bak` | `components/izpages/sso/SsoProtocolSlider.tsx` |
| `sso.css.bak` | `components/izpages/sso/sso.css` |
| `ssohero.css.bak` | `components/izpages/sso/ssohero.css` |
| `IzMocks.tsx.bak` | `components/izpages/pro/IzMocks.tsx` |

Full revert, from the repository root:

```bash
D=docs/fallback/sso-2026-11-11
cp $D/page.tsx.bak              app/zero-trust-features/single-sign-on/page.tsx
cp $D/SsoOrange.tsx.bak         components/izpages/sso/SsoOrange.tsx
cp $D/SsoScenes.tsx.bak         components/izpages/sso/SsoScenes.tsx
cp $D/SsoProtocolSlider.tsx.bak components/izpages/sso/SsoProtocolSlider.tsx
cp $D/sso.css.bak               components/izpages/sso/sso.css
cp $D/ssohero.css.bak           components/izpages/sso/ssohero.css
cp $D/IzMocks.tsx.bak           components/izpages/pro/IzMocks.tsx
rm -f components/izpages/sso/sso-faq.ts
```

`sso-faq.ts` is new, so a revert deletes it rather than restoring it.

One file here is shared. **`IzMocks.tsx`** holds the mock-ups for
`IzAgentCards`, which the components lab also renders. The rewrite
changed two strings in its MFA mock — the factor chip "Hardware key"
became "Security key" to match the MFA page's method list, and
"Group: Finance · profile 2 of 5" lost the count, which implied a cap
on auth profiles and disagreed with the 8 quoted elsewhere. Reverting
puts both back. Every other file here is used only by this page.
