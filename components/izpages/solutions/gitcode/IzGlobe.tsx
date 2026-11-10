"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { AboutGlobeStill } from "@/components/izpages/about/AboutGlobeStill";

/* ============================================================
   IzGlobe — the /about-us globe, reused and bounded.

   Both cards in "Where VPNs fall short" stand on the same world, so
   they mount the same globe through this one wrapper rather than
   each carrying a copy of the mount logic. The pair reads as a
   before and after precisely because the ground under them is
   identical and only what sits on it changes.

   WHAT THIS ADDS over importing AboutGlobe directly:

     · a lazy gate — the canvas does not mount until the card is a
       viewport away, and then the observer disconnects. This is a
       one-way gate, not play/pause: re-creating a WebGL context
       every time a card scrolls past costs far more than leaving
       one running;
     · the theme, which the canvas takes as hex props because a
       THREE.Color cannot parse a CSS variable. Watching
       `data-theme` on the `.iz` root is more honest than re-reading
       localStorage, which the switcher writes but does not own;
     · the drawn still underneath, which is what shows before WebGL
       is up, all that shows if the context is refused, and the
       accessible name for the whole thing — a canvas of dots
       describes itself to nobody.

   ▸ TWO ON ONE PAGE ◂ this mounts two WebGL contexts where both
   cards are in view. Browsers allow far more than two, both are
   capped-dpr and low-power, and both are lazy — but if the pair ever
   needs to get cheaper, swapping the second one to `AboutGlobeStill`
   is a one-line change here rather than a rewrite of a card.
   ============================================================ */

const AboutGlobe = dynamic(() => import("@/components/izpages/about/AboutGlobe"), {
  ssr: false,
  loading: () => <GlobeStill />,
});

function GlobeStill() {
  return (
    <div className="ab-globe-canvas">
      <div className="ab-globe-under">
        <AboutGlobeStill label={false} />
      </div>
    </div>
  );
}

export function IzGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [theme, setTheme] = useState<"paper" | "dark">("dark");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = ref.current?.closest(".iz") as HTMLElement | null;
    if (!root) return;
    const read = () => setTheme(root.getAttribute("data-theme") === "paper" ? "paper" : "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  return (
    <div className="izglobe" ref={ref}>
      {mount ? <AboutGlobe theme={theme} /> : <GlobeStill />}
    </div>
  );
}
