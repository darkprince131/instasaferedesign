import cut01 from "@/public/people/cutouts/cut-01.json";
import cut02 from "@/public/people/cutouts/cut-02.json";
import cut06 from "@/public/people/cutouts/cut-06.json";
import cut07 from "@/public/people/cutouts/cut-07.json";
import cut09 from "@/public/people/cutouts/cut-09.json";
import cut15 from "@/public/people/cutouts/cut-15.json";
import cut16 from "@/public/people/cutouts/cut-16.json";
import cut17 from "@/public/people/cutouts/cut-17.json";
import cut11 from "@/public/people/cutouts/cut-11.json";
import cut12 from "@/public/people/cutouts/cut-12.json";
import cut13 from "@/public/people/cutouts/cut-13.json";
import cut14 from "@/public/people/cutouts/cut-14.json";
import cut08 from "@/public/people/cutouts/cut-08.json";
import cut10 from "@/public/people/cutouts/cut-10.json";
import type { Sidecar } from "./registration";

/* ============================================================
   The cutout registry — what the stage needs to know about a
   photograph that is not in the photograph.

   `gaze` is the direction the person is looking. It still decides which
   side of a two-column stage the person faces into, which is the
   composition rule the kit rests on: the reader's eye is already
   travelling that way, so the console goes there.

   THE FILES ARE THE CLEAN EXPORTS NOW — cut-NN-rgba.webp (converted from the 2 MB PNG exports at the same pixels; the PNGs stay on disk as masters) at 2400x1792
   (landscape) or 2048x3072 (portrait), background removed properly, no
   hand-made matte. `aspect` is therefore the SOURCE frame by default;
   the only reason to write anything else is a crop box that trims the
   frame, and `crop` (an object-position) then chooses which part of it
   survives. cut-01 is the one such case: full-frame it is head-to-desk
   with a lot of ceiling, and the scene wants bust-to-desk, so it takes
   a 2400x1500 window positioned low.

   THE SIDECAR IS LIVE AGAIN. SRA-01 maps the mini console onto the
   laptop and SRA-03 maps two panels onto cut-09's two monitors, so
   `screens` is read in registry order: [0] is the left monitor, [1] the
   right. A cutout whose device shows its back to camera (cut-02) ships
   an empty `screens` and simply gets no mapping — that is honest, not
   a gap to fill.
   ============================================================ */

export type Gaze = "down-right" | "down-left" | "up-right" | "up-left" | "left" | "right" | "forward";

export type CutoutDef = {
  id: string;
  src: string;
  gaze: Gaze;
  /** CSS object-position */
  crop: string;
  /** width / height of the visible crop box */
  aspect: number;
  sidecar: Sidecar;
};

export const CUTOUTS: Record<string, CutoutDef> = {
  "cut-01": {
    id: "cut-01",
    src: "/people/cutouts/cut-01-rgba.webp",
    gaze: "down-right",
    /* bust-to-desk: the window is a 2400x1500 slice held low in the frame */
    /* air above her head for the tiles to sit in */
    crop: "50% 20%",
    aspect: 2400 / 1700,
    sidecar: cut01 as Sidecar,
  },
  "cut-09": {
    id: "cut-09",
    src: "/people/cutouts/cut-09-rgba.webp",
    gaze: "forward",
    /* both monitors carry a mini panel, so the crop is held high enough
       that the two screen quads sit in the middle of the frame rather
       than at its bottom edge */
    crop: "50% 26%",
    aspect: 2400 / 1500,
    sidecar: cut09 as Sidecar,
  },
  "cut-02": {
    id: "cut-02",
    src: "/people/cutouts/cut-02-rgba.webp",
    gaze: "up-left",
    /* bust-to-desk, held high: she looks up-left, and the ring of
       contexts needs the air over her right shoulder */
    crop: "50% 22%",
    aspect: 2400 / 1700,
    sidecar: cut02 as Sidecar,
  },
  "cut-11": {
    id: "cut-11",
    src: "/people/cutouts/cut-11-rgba.webp",
    gaze: "down-right",
    /* the source is a tall 2048x3072 portrait; full frame it is
       knees-to-ceiling and the laptop ends up a thumbnail. A 2048x2100
       window held high keeps him bust-to-desk, leaves air over his
       shoulder for the ring, and gets the lid big enough to map on */
    crop: "50% 8%",
    aspect: 2048 / 1500,
    sidecar: cut11 as Sidecar,
  },
  "cut-12": {
    id: "cut-12",
    src: "/people/cutouts/cut-12-rgba.webp",
    gaze: "down-left",
    /* no device in the frame, so nothing has to stay in view except her
       — same bust-to-desk window as cut-01, which is what makes the two
       scenes sit at the same scale on one page */
    crop: "50% 20%",
    aspect: 2400 / 1700,
    sidecar: cut12 as Sidecar,
  },
  "cut-13": {
    id: "cut-13",
    /* the export is a landscape canvas with a full-length figure in the
       middle; cover cannot zoom, so this is a bust cut from it (no mapping
       on this cutout, so the sidecar does not care) */
    src: "/people/cutouts/cut-13-bust-rgba.webp",
    gaze: "right",
    /* the only PORTRAIT crop in the kit, and deliberately: he is on a
       plant floor holding a handset, and a landscape window fills the
       column with background instead of with him. The 2048x2300 box
       trims the sides to a bust and the console takes the width back. */
    crop: "50% 0%",
    aspect: 993 / 1018,
    sidecar: cut13 as Sidecar,
  },
  "cut-14": {
    id: "cut-14",
    src: "/people/cutouts/cut-14-rgba.webp",
    gaze: "up-right",
    crop: "50% 34%",
    aspect: 2400 / 1792,
    sidecar: cut14 as Sidecar,
  },

  /* ---------- lane A ----------
     TWO BUSTS WERE CUT, FOR THE REASON cut-13's WAS. Cover cannot zoom
     past the source aspect: on a 2048x3072 canvas holding a full-length
     figure, every crop this stage can express is either the whole body
     or a wide letterbox of it, and both give a 40px face. So cut-03 and
     cut-06 ship a bust PNG cut from the clean export, and the registry
     aspect is the bust's own frame — which also means cover trims
     nothing and the registered quad lands exactly where the sidecar
     put it. */
  "cut-03": {
    id: "cut-03",
    /* bust cut at (380, 40) from the 2048x3072 export, 1280x1200 */
    src: "/people/cutouts/cut-03-bust-rgba.webp",
    /* he is reading the handset, and it is on our left */
    gaze: "down-left",
    /* the box IS the file, so object-position has nothing to choose */
    crop: "50% 50%",
    aspect: 1280 / 1200,
    /* THE ONE INLINE SIDECAR IN THE REGISTRY. The phone quad is real —
       it is cut-03.json's, moved by the crop origin — but the JSON on
       disk describes the uncropped frame, and a scene that maps onto
       the bust needs the bust's coordinates. Writing the offset here,
       next to the crop it belongs to, keeps the two from drifting; a
       second JSON file would let one be edited without the other. */
    sidecar: {
      id: "cut-03-bust",
      w: 1280,
      h: 1200,
      screens: [
        {
          corners: [[238, 766], [330, 766], [380, 862], [258, 856]],
          bbox: [222, 764, 160, 106],
        },
      ],
    },
  },
  "cut-06": {
    id: "cut-06",
    /* bust cut at (420, 40) from the 2048x3072 export, 1240x1250 */
    src: "/people/cutouts/cut-06-bust-rgba.webp",
    /* arms folded, looking up over his right shoulder — our right, so
       the card takes the right column */
    gaze: "up-right",
    crop: "50% 50%",
    aspect: 1240 / 1250,
    /* no device in the frame; the sidecar's screens array is empty and
       the stage simply paints nothing */
    sidecar: cut06 as Sidecar,
  },
  "cut-07": {
    id: "cut-07",
    /* NO BUST HERE. The landscape export already frames him bust-to-desk
       and he holds better than half the width; cutting into it would
       lose the desk, which is the thing a scene about retiring a desktop
       farm is standing next to. */
    src: "/people/cutouts/cut-07-rgba.webp",
    gaze: "forward",
    /* the 2400x1700 window drops the empty floor under the desk and
       leaves a little air over his head */
    crop: "50% 40%",
    aspect: 2400 / 1700,
    sidecar: cut07 as Sidecar,
  },
  "cut-04": {
    id: "cut-04",
    /* Arjun standing with the phone, its BACK to the camera — the mirror
       of cut-03. Nothing to map, which is the point of choosing it for a
       scene whose argument lives beside him; a bust cut from the 2048x3072
       portrait so he is not a small figure in a tall frame. */
    src: "/people/cutouts/cut-04-bust-rgba.webp",
    gaze: "down-right",
    crop: "50% 30%",
    aspect: 1339 / 1500,
    sidecar: { id: "cut-04", w: 1339, h: 1840, screens: [] },
  },
  /* three desk scenes the user generated on 2026-09-04 (ChatGPT, transparent
     exports), rear three-quarter like cut-01/09 so the device screen faces
     the camera and maps. Quads by cv2 dark-quad detection, verified on the
     debug overlays; cut-16's screen was declared by eye because the
     detector fused the screen with the keyboard deck. */
  "cut-15": {
    id: "cut-15",
    src: "/people/cutouts/cut-15-rgba.webp",
    gaze: "right",
    crop: "50% 20%",
    aspect: 1452 / 1083,
    sidecar: cut15 as Sidecar,
  },
  "cut-16": {
    id: "cut-16",
    src: "/people/cutouts/cut-16-rgba.webp",
    gaze: "right",
    crop: "50% 20%",
    aspect: 1452 / 1083,
    sidecar: cut16 as Sidecar,
  },
  "cut-17": {
    id: "cut-17",
    src: "/people/cutouts/cut-17-rgba.webp",
    gaze: "right",
    crop: "50% 20%",
    aspect: 1452 / 1083,
    sidecar: cut17 as Sidecar,
  },
  "cut-10": {
    id: "cut-10",
    src: "/people/cutouts/cut-10-rgba.webp",
    /* she is looking straight down at the tablet in her hands; neither
       side is "the direction of the gaze", so the scene keeps the
       kit's default order — figure first, panels to its right */
    gaze: "forward",
    /* NO MAPPING ON THIS ONE, and the sidecar is why it has to be said
       here: it declares a screen, but the quad is the tablet's BACK
       EDGE. She is holding the glass towards the desk and the camera is
       behind it, so the 637x134 wedge the detector found is a bezel,
       not a display. VOI-01 therefore passes no `screen` painter and
       the stage paints nothing — the same honest outcome cut-02 gets
       for a lid facing away, reached by a different route.
       The 2100x1792 window trims a little of the empty ground either
       side and holds her nearer the middle of the box; the desk still
       runs edge to edge, which is what she is standing at. */
    crop: "45% 50%",
    aspect: 2100 / 1792,
    sidecar: cut10 as Sidecar,
  },
  "cut-08": {
    id: "cut-08",
    src: "/people/cutouts/cut-08-rgba.webp",
    /* walking in, smiling past the camera to his left — our right, so
       the panel takes the right column */
    gaze: "up-right",
    /* THE ONLY FULL-LENGTH FIGURE IN THE KIT, and deliberately: MNA-01
       is about a person arriving on day one with a bag, and a bust
       would throw away the walk that says so. A 2048x2560 window held
       low keeps him head to shoes with a little air at both ends;
       cutting to the waist for a friendlier aspect would have left a
       man standing still. His column is narrowed in usecases-c.css
       instead, so the height buys the panel width rather than costing
       it. */
    crop: "50% 45%",
    aspect: 2048 / 2560,
    /* no device in the frame; screens is empty and the stage paints
       nothing */
    sidecar: cut08 as Sidecar,
  },
};
