import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

/* ============================================================
   The `.iz` design-system faces: Geist Sans for display AND body,
   Geist Mono for the data/label layer.

   ▸ SELF-HOSTED, NOT next/font/google ◂ these were three
   next/font/google calls — Geist twice and Geist Mono — until
   1 Dec 2026. `next/font/google` is broken under
   `output: "export"` in Next 16.2.9 and the export is how this
   site deploys to Netlify:

     Turbopack:  Module not found: Can't resolve
                 '@vercel/turbopack-next/internal/font/google/font'
     webpack:    Module build failed (next-font-loader):
                 TypeError: Cannot read properties of null (reading '1')

   Both engines, and it reproduces locally with the network fine,
   so it is the loader and not a blocked font fetch. It failed
   twelve consecutive Netlify deploys while the site kept serving
   the last good build, so the only symptom was that pushes
   stopped appearing.

   The `geist` package ships the same faces as local files and
   goes through next/font/local, which is a different loader and
   is unaffected. Nothing is fetched at build time, and no page
   asks fonts.gstatic.com for anything at runtime either — which
   is also one less third party to declare in the consent notice.

   DO NOT "simplify" this back to next/font/google without running
   `npm run build:static` to completion. A plain `next build`
   passes either way, so it will tell you nothing.

   The variable names are the package's own, `--font-geist-sans`
   and `--font-geist-mono`; iz-system.css §1 reads them. The old
   `--font-disp` / `--font-body2` / `--font-mono2` names are gone.
   ============================================================ */

/** The three class names to drop on the `.iz` wrapper div. */
export const izFontVars = `${GeistSans.variable} ${GeistMono.variable}`;
