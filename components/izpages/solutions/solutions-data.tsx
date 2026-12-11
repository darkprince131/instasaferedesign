import type { SolutionBodies } from "./solutions-types";
import { BODIES_A } from "./data-a";
import { BODIES_B } from "./data-b";
import { BODIES_C } from "./data-c";
import { BODIES_D } from "./data-d";
import { BODIES_E } from "./data-e";
import { BODIES_F } from "./data-f";
import { BODIES_G } from "./data-g";

/* One file per lane, one map: the fourteen original bodies were written
   in three parallel lanes (1–5, 6–10, 11–14 in the master's order) and
   each lane owns its file, so nobody edits a 1,500-line data file at the
   same time as somebody else. Lane D took the guides, the legal set and
   the company pages; lane E is the GitHub pair, the overview and its
   architecture brief. The renderer only ever sees this map. */
export const SOLUTION_BODY: SolutionBodies = {
  ...BODIES_A,
  ...BODIES_B,
  ...BODIES_C,
  ...BODIES_D,
  ...BODIES_E,
  /* LANE F LAST, AND THAT ORDERING IS LOAD-BEARING. It serves the
     approved single page for GitLab and GitHub at both addresses, and
     it deliberately overrides lane E's key for
     /solutions/secure-access-for-github. Lane E's deep technical pair
     is kept in the tree rather than deleted — its architecture brief
     still has its own URL — but it no longer owns the overview route.
     Moving this spread above BODIES_E would silently restore the old
     page. */
  ...BODIES_F,
  /* LANE G — the USB Boot Client page. A new URL, not an inherited
     one, and the only body here that owns exactly one route. */
  ...BODIES_G,
};
