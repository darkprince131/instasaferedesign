import type { SolutionBodies } from "./solutions-types";
import { BODIES_A } from "./data-a";
import { BODIES_B } from "./data-b";
import { BODIES_C } from "./data-c";
import { BODIES_D } from "./data-d";

/* Three files, one map: the fourteen bodies were written in three
   parallel lanes (1–5, 6–10, 11–14 in the master's order) and each
   lane owns its file, so nobody edits a 1,500-line data file at the
   same time as somebody else. The renderer only ever sees this map. */
export const SOLUTION_BODY: SolutionBodies = { ...BODIES_A, ...BODIES_B, ...BODIES_C, ...BODIES_D };
