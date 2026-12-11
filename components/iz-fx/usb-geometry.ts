/* ============================================================
   usb-geometry.ts — the plan-view drawing of a USB-A flash drive,
   part by part, plus where each part sits on the explosion axis.

   WHY PLAN VIEW. <ExplodedUsb /> is real CSS 3D: every part is a flat
   plane stacked on the assembly's local Z and the whole stack is
   tilted and spun. So each part is drawn ONCE, looking straight down
   at the drive, in the shared box below. The isometric look is the
   tilt, not the drawing — which is the only reason the figure can
   rotate at all. An iso-projected drawing is a picture of one angle.

   THE BOX. 460 x 240, drive lying along +x with the plug at the left.
   After the stage's rotateX the box is squashed to about 47% of its
   height, so the drive is drawn FATTER than a photograph: 310 x 152
   in plan comes out near 310 x 71 on screen, which is the ~4:1 a
   real stick reads as.

   THE PARTS are the parts a flash drive actually has, in order of
   assembly: two housing shells, the board, the controller, the NAND
   package that holds the image, the crystal that clocks it, the
   plug's steel shield, the insulator tongue, its four contacts, the
   activity LED, and the cap. Nothing invented, nothing left out that
   a reader would miss.
   ============================================================ */

export const USB_VB = "0 0 460 240";
export const [USB_W, USB_H] = [460, 240];

/** the drive's own body, shared by both housing shells */
export const SHELL = { x: 120, y: 44, w: 310, h: 152, r: 22 };
/** the board inside it, running under the plug */
export const PCB = { x: 104, y: 62, w: 300, h: 116, r: 6 };
/** USB-A plug: the steel shield, and the insulator tongue inside it */
export const SHIELD = { x: 24, y: 70, w: 100, h: 100, r: 4 };
export const TONGUE = { x: 34, y: 88, w: 82, h: 64 };
/** the four contacts on the tongue: VBUS, D-, D+, GND. Gold. */
export const CONTACTS = [
  { x: 44, y: 93, w: 62, h: 10, pin: "1", net: "VBUS" },
  { x: 44, y: 107, w: 62, h: 10, pin: "2", net: "D−" },
  { x: 44, y: 121, w: 62, h: 10, pin: "3", net: "D+" },
  { x: 44, y: 135, w: 62, h: 10, pin: "4", net: "GND" },
] as const;

/** what is soldered to the top of the board */
export const CONTROLLER = { x: 150, y: 84, w: 74, h: 72 };
export const NAND = { x: 242, y: 78, w: 136, h: 84 };
export const CRYSTAL = { x: 304, y: 170, w: 44, h: 20 };
export const PASSIVES = [
  { x: 234, y: 170, w: 16, h: 9 },
  { x: 258, y: 170, w: 16, h: 9 },
  { x: 234, y: 50, w: 16, h: 9 },
  { x: 262, y: 50, w: 16, h: 9 },
] as const;
export const LED = { cx: 398, cy: 120, r: 9 };
/** the cap, parked above everything */
export const CAP = { x: 10, y: 34, w: 126, h: 172, r: 24 };
/** the host port the plug goes into, parked below everything */
export const PORT = { x: 6, y: 58, w: 150, h: 124, r: 5 };

/* ---------- the explosion axis ----------
   z in px along the assembly's local Z, which the stage's tilt turns
   into screen height. `t` is how many 1.6px slices the part is
   extruded by: a housing shell is a slab, a contact is foil. Slices
   are what make a flat plane read as a solid from every angle, and
   what makes an upper part OCCLUDE a lower one instead of showing
   through it. */
export type UsbPart = {
  id: string;
  z: number;
  t: number;
  /** label for the annotated variant; omitted parts are not called out */
  label?: string;
  note?: string;
  /** label side and its height up the stage, as a % from the top */
  side?: "l" | "r";
  at?: number;
};

export const USB_PARTS: UsbPart[] = [
  { id: "field", z: -258, t: 1 },
  { id: "port", z: -158, t: 7, label: "HOST PORT", note: "The machine you borrowed. It never boots its own disk.", side: "r", at: 86 },
  { id: "shell-bottom", z: -82, t: 8, label: "BASE SHELL", side: "l", at: 71 },
  { id: "plug", z: -30, t: 6, label: "FOUR GOLD CONTACTS", note: "VBUS, D−, D+, GND. The whole workspace arrives through these.", side: "r", at: 61 },
  { id: "pcb", z: 10, t: 3, label: "BOARD", side: "l", at: 51 },
  { id: "chips", z: 50, t: 5, label: "CONTROLLER + NAND", note: "Where InstaSafe OS sits, with the agent and the remote desktop client.", side: "r", at: 41 },
  { id: "shell-top", z: 134, t: 8, label: "ETCHED HOUSING", side: "l", at: 26 },
  { id: "cap", z: 216, t: 8, label: "CAP", side: "r", at: 11 },
];

export const SLICE = 2.6;

/** Spread helper. The manifests above count in w/h because that is how
    a part is dimensioned on a drawing; `<rect>` wants width/height, and
    spreading w/h straight into one renders NOTHING AT ALL — no error,
    no warning, just a part that silently is not there. That cost a
    build pass, so the conversion has one home. */
export const box = (b: { x: number; y: number; w: number; h: number }) => ({
  x: b.x,
  y: b.y,
  width: b.w,
  height: b.h,
});
