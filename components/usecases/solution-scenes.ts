import type { ComponentType } from "react";

import { RaScenes } from "./RaScenes";
import { VpnScenes } from "./VpnScenes";
import { TpaScenes } from "./TpaScenes";
import { ByodScenes } from "./ByodScenes";
import { CloudScenes } from "./CloudScenes";
import { HybridScenes } from "./HybridScenes";
import { VdiScenes } from "./VdiScenes";
import { DevopsScenes } from "./DevopsScenes";
import { PamScenes } from "./PamScenes";
import { DbaScenes } from "./DbaScenes";
import { LegacyScenes } from "./LegacyScenes";
import { VoipScenes } from "./VoipScenes";
import { ComplianceScenes } from "./ComplianceScenes";
import { MnaScenes } from "./MnaScenes";

/* ============================================================
   SOLUTION_SCENES — the drawn use-case section, keyed by route.

   This map used to live inside ScaffoldPage, which was fine while
   the scaffold was the only thing that rendered scenes. It is not
   any more: SolutionPage renders them as the `scenes` section of a
   bespoke body, and ScaffoldPage still renders them under the
   capability grid for the routes that have no body yet. Two
   importers, so the map is its own module — the alternative was
   SolutionPage importing from ScaffoldPage while ScaffoldPage
   imports SolutionPage, which is a cycle.

   Each scene component owns its `<section className="uc-section
   iz-railed">` and its own `.iz-wrap`, so NOTHING wraps it. A page
   joins by adding one line here and nothing else.
   ============================================================ */
export const SOLUTION_SCENES: Record<string, ComponentType> = {
  "/solutions/secure-remote-access": RaScenes,
  "/solutions/vpn-alternative": VpnScenes,
  "/solutions/third-party-access": TpaScenes,
  "/solutions/byod": ByodScenes,
  "/solutions/secure-cloud-access": CloudScenes,
  "/solutions/hybrid-work": HybridScenes,
  "/solutions/vdi-alternative": VdiScenes,
  "/solutions/devops-security": DevopsScenes,
  "/solutions/privileged-access": PamScenes,
  "/solutions/database-access": DbaScenes,
  "/solutions/legacy-apps": LegacyScenes,
  "/solutions/secure-voip": VoipScenes,
  "/solutions/compliance": ComplianceScenes,
  "/solutions/mergers-acquisitions": MnaScenes,
};
