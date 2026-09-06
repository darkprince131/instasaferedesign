import { LineArt } from "@/components/lineart/LineArt";
import type { PlateSlug } from "@/components/lineart/plates";
import type { ArtifactProps } from "./types";

/* A traced line-art plate as an outcomes artifact.

   The artifact contract is `{ highlightIndex }` and nothing else; a
   plate is one drawing with no addressable parts, so it takes the prop
   and ignores it. Columns still hover — nothing in the picture answers,
   which the rule allows: the hover link lights a PART, and a plate has
   none. The rest of the section behaves exactly as with any artifact.

   Every registry slug in components/lineart/plates.ts becomes an
   artifact under its own name through this factory — see index.ts. */
export function plate(slug: PlateSlug) {
  function PlateArtifact(_props: ArtifactProps) {
    return <LineArt slug={slug} />;
  }
  PlateArtifact.displayName = `Plate(${slug})`;
  return PlateArtifact;
}
