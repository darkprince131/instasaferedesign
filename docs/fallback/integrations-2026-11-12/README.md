# Integrations links + the code-platform spotlight — fallback (2026-11-12)

Copies taken before the first edit. `.bak` keeps them out of
TypeScript's program and the Next build.

| Snapshot | Restores to |
| --- | --- |
| `integrations.data.ts.bak` | `components/izpages/integrations/integrations.data.ts` |
| `IntegrationsPage.tsx.bak` | `components/izpages/integrations/IntegrationsPage.tsx` |
| `integrations.css.bak` | `components/izpages/integrations/integrations.css` |
| `data-a.tsx.bak` | `components/izpages/solutions/data-a.tsx` |
| `IzGhMascot.tsx.bak` | `components/izpages/solutions/github/IzGhMascot.tsx` |

```bash
D=docs/fallback/integrations-2026-11-12
cp $D/integrations.data.ts.bak components/izpages/integrations/integrations.data.ts
cp $D/IntegrationsPage.tsx.bak components/izpages/integrations/IntegrationsPage.tsx
cp $D/integrations.css.bak     components/izpages/integrations/integrations.css
cp $D/data-a.tsx.bak           components/izpages/solutions/data-a.tsx
rm -f components/izpages/solutions/IzCodeSpotlight.tsx
```

`IzGhMascot.tsx` is listed for completeness only — it was edited to
take a GitLab mark, that failed (below), and it has already been
restored from this snapshot. It is byte-identical to the file in the
tree; nothing needs doing to it.

`IzCodeSpotlight.tsx` is new, so a revert deletes it. Its CSS is
appended to `components/izpages/solutions/solutions.css` (`.izcs-*`),
which also carries the `.izdn` / `.izso--tech` blocks from earlier the
same day — see `docs/fallback/gitcode-2026-11-12/` for that file's own
snapshot, and take the one you actually want to go back to.

## Open: the GitLab mascot

The section on `/solutions/secure-remote-access/` was asked for with a
"GitLab fake-3D illustration", and it currently renders the real mark
flat on a plate instead. That is not a shortcut, it is the limit of
the asset:

`IzGhMascot` extrudes ONE outline eighteen times. GitLab's shipped
`public/logos/integrations/gitlab.svg` is four subpaths, each a
different red, that only read as a tanuki when drawn with their own
fills. Three ways were tried and all three drew something wrong:

1. all four concatenated, nonzero — the gaps between the wings fill
   in and it is a solid blob;
2. all four concatenated, evenodd — the facets punch each other out;
3. the first subpath alone — it is not the outline, just the body.

(A fourth bug was found and fixed on the way: three of the four
subpaths begin with a lowercase `m`, which is relative to wherever the
previous subpath ended, so concatenating them scatters the facets.
That one is a genuine trap for any future attempt.)

**To finish it**: supply a flattened, single-path GitLab silhouette
(any vector editor's "unite" on the four facets, exported as one
path), drop it in as a constant, and switch the section's
`art="logo"` to `art="mascot"`. `IzCodeSpotlight` already takes both
and needs no other change.

**Or leave it flat**, which is the better trademark answer anyway:
GitLab's brand guidance, like GitHub's, asks that the mark not be
recoloured or modified, and the extruded accent-orange version does
both. The GitHub pages already carry a trademark line for exactly
this reason; this section does not need one while the mark is
unmodified.
