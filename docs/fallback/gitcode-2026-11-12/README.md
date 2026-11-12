# GitHub/GitLab pages, globes and resource centre — fallback (2026-11-12)

Copies taken immediately before the first edit of 2026-11-12. The
`.bak` extension keeps them out of TypeScript's program and the Next
build; nothing imports them.

## Reverting

| Snapshot | Restores to |
| --- | --- |
| `gitcode-globe.ts.bak` | `components/izpages/solutions/gitcode/gitcode-globe.ts` |
| `gitcode.css.bak` | `components/izpages/solutions/gitcode/gitcode.css` |
| `IzGlobeCard.tsx.bak` | `components/izpages/solutions/gitcode/IzGlobeCard.tsx` |
| `IzVpnTangle.tsx.bak` | `components/izpages/solutions/gitcode/IzVpnTangle.tsx` |
| `data-e.tsx.bak` | `components/izpages/solutions/data-e.tsx` |
| `data-f.tsx.bak` | `components/izpages/solutions/data-f.tsx` |
| `SolutionPage.tsx.bak` | `components/izpages/solutions/SolutionPage.tsx` |
| `solutions-types.ts.bak` | `components/izpages/solutions/solutions-types.ts` |
| `solutions.css.bak` | `components/izpages/solutions/solutions.css` |
| `resource-center.ts.bak` | `lib/resource-center.ts` |

```bash
D=docs/fallback/gitcode-2026-11-12
cp $D/gitcode-globe.ts.bak    components/izpages/solutions/gitcode/gitcode-globe.ts
cp $D/gitcode.css.bak         components/izpages/solutions/gitcode/gitcode.css
cp $D/IzGlobeCard.tsx.bak     components/izpages/solutions/gitcode/IzGlobeCard.tsx
cp $D/IzVpnTangle.tsx.bak     components/izpages/solutions/gitcode/IzVpnTangle.tsx
cp $D/data-e.tsx.bak          components/izpages/solutions/data-e.tsx
cp $D/data-f.tsx.bak          components/izpages/solutions/data-f.tsx
cp $D/SolutionPage.tsx.bak    components/izpages/solutions/SolutionPage.tsx
cp $D/solutions-types.ts.bak  components/izpages/solutions/solutions-types.ts
cp $D/solutions.css.bak       components/izpages/solutions/solutions.css
cp $D/resource-center.ts.bak  lib/resource-center.ts
rm -f components/izpages/solutions/IzDocNav.tsx
rm -f public/docs/instasafe-company-brochure.pdf
```

`IzDocNav.tsx` and the brochure PDF are new, so a revert deletes them.

## Reverting one piece at a time

The three changes are independent:

- **The globes** live entirely in `gitcode-globe.ts`, `IzGlobeCard.tsx`,
  `IzVpnTangle.tsx` and the `izgc`/`izvt` half of `gitcode.css`.
  Restoring those four undoes the halved stage, the smaller VPN box
  and the larger dialogues, and touches nothing else.
- **The contents rail and the technical density** are the `docNav`
  field (`solutions-types.ts`), its two consumers (`data-e.tsx` for
  the architecture brief, `data-f.tsx` for the GitHub/GitLab page),
  the `.izso--tech` wrapper in `SolutionPage.tsx`, the `.izdn` and
  `.izso--tech` blocks appended to `solutions.css`, and `IzDocNav.tsx`.
  `docNav` is optional, so deleting it from one body turns the rail
  and the density off for that page alone — the cheapest partial
  revert, and no other solution page is affected either way.
- **The brochure** is one entry in `lib/resource-center.ts` plus the
  file in `public/docs/`.

## Open

`BROCHURES[0]`'s title and blurb are a guess. The PDF is a four-page
Canva export whose pages are images, so there is no text to read; the
only page that could be rendered was the cover, which is the site's own
doorway-portal photograph. Confirm both before this ships.
