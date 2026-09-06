import type { ComponentType } from "react";
import type { ArtifactProps } from "./types";
import { LedgerPlate } from "./LedgerPlate";
import { ConcentricRings } from "./ConcentricRings";
import { BoundaryPlate } from "./BoundaryPlate";
import { StampRecord } from "./StampRecord";
import { ZtnaArchitecture } from "./ZtnaArchitecture";
import { ZtaaIdentity } from "./ZtaaIdentity";
import { IamDirectory } from "./IamDirectory";
import { SsoLogin } from "./SsoLogin";
import { MfaEngine } from "./MfaEngine";
import { DevicePosture } from "./DevicePosture";
import { EndpointControls } from "./EndpointControls";
import { MigrationTimeline } from "./MigrationTimeline";
import { VpnAccessPlane } from "./VpnAccessPlane";
import { RemoteAccessPlane } from "./RemoteAccessPlane";
import { VendorPass } from "./VendorPass";
import { ByodBoundary } from "./ByodBoundary";
import { CloudAccessLayer } from "./CloudAccessLayer";
import { DevopsEnclosure } from "./DevopsEnclosure";
import { PrivilegedSessionRecord } from "./PrivilegedSessionRecord";
import { VoipSession } from "./VoipSession";
import { HybridStack } from "./HybridStack";
import { BoundDevices } from "./BoundDevices";
import { SessionStream } from "./SessionStream";
import { DomainRegister } from "./DomainRegister";
import { plate } from "./Plate";
import { SebArchitecture } from "./SebArchitecture";
import { PLATE_SLUGS, type PlateSlug } from "@/components/lineart/plates";

/* The artifact registry.

   Twelve types exist in docs/three-outcomes-rule.md; four are built.
   Add the rest as their pages come up — and check the rule before
   picking one. The two constraints that matter:

     · the artifact depicts the NOUN the three outcomes share
     · never repeat a type within a cluster

   Seven of the twelve carry no connecting lines. Favour those: lines
   are what make every section read as the same flowchart. */
const PLATE_ARTIFACTS = Object.fromEntries(PLATE_SLUGS.map((s) => [s, plate(s)])) as Record<
  PlateSlug,
  ComponentType<ArtifactProps>
>;

export const ARTIFACTS = {
  "ledger-plate": LedgerPlate, // T1 · removal, revocation
  "concentric-rings": ConcentricRings, // T2 · many inputs → one decision
  "boundary-plate": BoundaryPlate, // T4 · containment, blast radius
  "stamp-record": StampRecord, // T9 · proof, attribution, audit
  "migration-timeline": MigrationTimeline, // T7 · time-bound access, migration
  "vpn-access-plane": VpnAccessPlane, // per-page · routes to named apps, network absent
  "remote-access-plane": RemoteAccessPlane, // per-page · three places, one door, one log
  "vendor-pass": VendorPass, // T7 per-page · a grant that expires on its own
  "byod-boundary": ByodBoundary, // T10 per-page · one device, two territories
  "devops-enclosure": DevopsEnclosure, // per-page · the toolchain inside the envelope
  "privileged-session-record": PrivilegedSessionRecord, // T11 per-page · the session as evidence
  "voip-session": VoipSession, // T8 per-page · the call, and what it costs
  "hybrid-stack": HybridStack, // per-page · one stack, not two
  "cloud-access-layer": CloudAccessLayer, // per-page · one stratum under every cloud
  "ztna-architecture": ZtnaArchitecture, // per-page · the fork: granted vs unreachable
  "ztaa-identity": ZtaaIdentity, // per-page · one record feeding every session
  "iam-directory": IamDirectory, // per-page · sources converge, estate follows
  "sso-login": SsoLogin, // per-page · sprawl → one credential → every session
  "mfa-engine": MfaEngine, // per-page · every entry point, friction sized to risk
  "device-posture": DevicePosture, // per-page · signals in, three answers out
  "endpoint-controls": EndpointControls, // per-page · refused inside the session
  "bound-devices": BoundDevices, // per-page · the approved-hardware roster
  "session-stream": SessionStream, // T11 per-page · one session, re-decided per request
  "domain-register": DomainRegister, // per-page · the directory seen from inside
  "seb-architecture": SebArchitecture, // T10 per-page · the governed window and its controls
  /* Every traced line-art plate, under its own slug — the 34 scenes in
     components/lineart/plates.ts. A plate is a THIRTEENTH type in the
     rule's terms: one drawing, no addressable parts, no hover link.
     Pick one the way the rule says — the noun, never twice in a
     cluster — and check /dev/lineart before choosing. */
  ...PLATE_ARTIFACTS,
} satisfies Record<string, ComponentType<ArtifactProps>>;

export type ArtifactSlug = keyof typeof ARTIFACTS;
export type { ArtifactProps };
