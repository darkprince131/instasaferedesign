# -*- coding: utf-8 -*-
"""Illustration audit: every major visual surface, judged against the
endpoint-controls hero (the agreed benchmark: drawn frames filled with real
things - people photos, real app faces, real objects, textured wallpaper).

Output: prototypes/content-copy/illustrations.html
Two halves: the audit table (what stays, what I upgrade in code, what needs
an image from you) and the shopping list (exact generation prompts).
"""
import html
import io

E = html.escape

# surface, where, verdict, judgment, plan
ROWS = [
 ("Home - doorway hero", "/",
  "KEEP",
  "Photographic office corridor inside the drawn portal frame, real wall panel, live checklist screen. This and the endpoint hero are the two benchmark visuals on the site.",
  "Nothing. This is the standard the rest is being pulled toward."),

 ("Home - control surface desktop", "/ (contextual access section)",
  "KEEP",
  "The scripted mini-desktop already uses the plum wallpaper, real taskbar and a visible cursor doing things. Reads as a machine being used.",
  "Minor: its desktop icons still use line glyphs; swap in the real app icon set from /public/apps (code only)."),

 ("Endpoint controls - hero, cards, simulator", "/platform/endpoint-controls",
  "KEEP",
  "The benchmark. Real photos on the actor pills, real app icons, accurate Chrome, plum wallpaper.",
  "Nothing."),

 ("Why - split-plane blueprint", "/why-instasafe-zero-trust",
  "KEEP",
  "The isometric container-rail drawing with CONTROL PLANE / DATA PLANE callouts is distinctive and looks drafted by a person. Exactly the human touch you want; photos would weaken its blueprint voice.",
  "Nothing structural. I will bump its caption type to the new legibility floor."),

 ("IAM - hero login trace", "/platform/iam",
  "UPGRADE IN CODE",
  "Strong structure (trace, person card, policy table, 2x2 apps) and it already carries Alen's photo. But the four app tiles and the gate icons are line glyphs, so the scene stops feeling real at the edges.",
  "Swap the four resource tiles to real logos (AWS, SAP exist already; add file-server/database glyphs from the integration set). No image needed from you."),

 ("IAM - identity sources + directory ring", "/platform/iam (sources + outcomes)",
  "UPGRADE IN CODE",
  "Top row already uses real provider logos - good. The center 'identity directory' ring is an empty circle with four text rows; the person the identity belongs to is nowhere.",
  "Put the cast inside the ring: three small round photos (Alen, Sophia, +1 new) orbiting the directory, their names under the lifecycle events. Needs cast photo G1."),

 ("MFA - six methods columns", "/multifactor-authentication",
  "NEEDS YOUR IMAGE",
  "The flattest high-value surface found. Six methods are line icons beside text; TOTP/push/biometric/hardware-key are physical, photogenic objects and none of them is shown.",
  "Rebuild the two columns around object photos: a phone showing a push prompt (G2), a hardware key (G3), a thumb on a sensor (G4). Code frames them in the drawn-card grammar with the chat demo untouched."),

 ("MFA - hero + simulator", "/multifactor-authentication",
  "UPGRADE IN CODE",
  "Simulator is content-rich. Hero device mock is generic.",
  "Reuse G2 phone photo in the hero, InstaSafe Authenticator UI composited on its screen (I build the overlay)."),

 ("SSO - portal window + login race", "/zero-trust-features/single-sign-on",
  "UPGRADE IN CODE",
  "Portal mock shows initials avatar and greyed-out ghost tiles; the app faces it opens are the whole point and they are blank.",
  "Alen's photo as the avatar, real app logos on the tiles (all in /public/logos/integrations), tighten the login card. No new image."),

 ("Device binding - hero device card", "/zero-trust-features/device-binding",
  "NEEDS YOUR IMAGE",
  "Structure is right and it already uses a real MacBook thumbnail - at 40px. The subject of the page (the physical machine) deserves the frame.",
  "Hero-grade laptop photo (G5) as the card's left panel, certificate/approval overlays drawn on top by code. Also fixed this pass: the card said arun.k@ - now alen.j@."),

 ("Device posture - tester + disassembly", "/zero-trust-features/device-posture-check",
  "UPGRADE IN CODE",
  "The interactive tester is strong (reads YOUR browser). The static scene beside it is line art.",
  "Reuse G5 laptop photo with the 25-checks overlay ring drawn around it. Same recipe as the OG card, in page scale."),

 ("ZTNA - dashboard + breach graph", "/zero-trust-network-access",
  "UPGRADE IN CODE",
  "Dashboard mock is dense and convincing (real names, real events). The lateral-movement graph is abstract but that is its job.",
  "Only swap: console user rows get cast photo chips instead of initial circles. No new image."),

 ("ZTAA - portal simulator", "/zero-trust-application-access",
  "KEEP",
  "Real logos, real cast, switchable people. Already hybrid.",
  "Nothing."),

 ("Solutions - fourteen cases + diagrams", "/solutions",
  "UPGRADE IN CODE",
  "The case grid is text-first, fine. The consolidation diagram is boxes-and-arrows.",
  "Low priority: real tool logos in the 'five tools go in' comparison (they exist). After the higher-impact pages."),

 ("Answer arts (8 what-is panels)", "site-wide",
  "UPGRADE IN CODE, LOW PRIORITY",
  "Consistent drawn-diagram family, already carry real handles and logos in places. They support reading; they do not need to carry the page.",
  "Keep the family. Where a diagram names a person, use the cast photo dot instead of a glyph. Batch after the big surfaces."),

 ("Careers", "/careers",
  "NEEDS YOUR IMAGE - REAL PHOTOS",
  "The one page where generated images are the wrong answer. It has no photograph of any human or the office.",
  "3-5 real photos from you (G7): the office, a working session, the team at normal work. Phone photos are fine; real beats polished here."),

 ("Book a demo", "/book-a-demo",
  "NEEDS YOUR IMAGE - REAL PHOTO",
  "Promises 'forty-five minutes with a solutions engineer' next to no engineer.",
  "One real SE headshot (G8) with name and role under the promise. Reuses the cast treatment."),

 ("Awards / newsroom / testimonials", "/awards + /instasafe-newsroom + home",
  "KEEP",
  "Real badges, real publication marks, real reviewer photos already in place.",
  "Nothing."),
]

# the shopping list
GENS = [
 ("G1", "Two more cast portraits", "AI-generate or real, your choice",
  "Square 1:1, head and shoulders, face filling ~60% of frame height, soft neutral studio background, warm daylight cast. Must sit beside the existing Alen/Sophia photos without a style jump. One man ~40s (for 'Arjun M. - Contractor'), one woman ~30s (for 'Neha V. - Analyst').",
  "2 people x 256px and 640px WebP -> /public/people/"),

 ("G2", "Phone with push prompt", "AI-generate",
  "PROMPT: Photorealistic studio photo of a hand holding a modern smartphone, screen facing the camera, screen pure white and EMPTY (UI gets composited later), soft warm studio light, light beige-grey seamless background, shallow depth of field, no logos, no text anywhere, slight three-quarter angle. 3:2 portrait crop.",
  "PNG >= 1600px tall -> I cut the screen area and composite the InstaSafe Authenticator UI in code"),

 ("G3", "Hardware security key", "AI-generate",
  "PROMPT: Macro product photo of a small USB-C hardware security key lying on a warm off-white paper surface, soft shadow, warm studio light, no branding or text on the key, slight angle showing the gold contact, clean minimal composition. 3:2.",
  "PNG >= 1600px wide, neutral background I can knock out"),

 ("G4", "Thumb on fingerprint sensor", "AI-generate, optional",
  "PROMPT: Close-up photo of a thumb resting on a laptop's fingerprint sensor, warm light, shallow focus, no screen visible, no logos, warm off-white tones. 3:2.",
  "PNG >= 1600px. If it comes out generic, skip it - the drawn icon stays"),

 ("G5", "Hero-grade laptop", "AI-generate",
  "PROMPT: Photorealistic studio photo of an open premium laptop at a slight three-quarter angle on a warm off-white desk, screen showing a plain dark purple-plum gradient wallpaper (no icons, no text), soft warm key light from the left, subtle reflection, light beige-grey seamless background. 3:2.",
  "PNG >= 2000px wide -> binding hero + posture scene; I draw the certificate/posture overlays"),

 ("G7", "Careers: real office photos", "REAL photos only",
  "3-5 photos from the Bengaluru office: the room, a whiteboard session, people at desks. Natural light, no posing needed. Phone camera is fine.",
  "JPG originals, biggest size you have -> I crop/treat to the site's warm palette"),

 ("G8", "Solutions engineer headshot", "REAL photo preferred",
  "One real SE who actually runs the demos. Same crop rules as the cast: square-ish, face ~60% of height, plain background.",
  "One photo, 640px+ -> /public/people/ + name/role for the caption"),
]

rows = "".join(
    '<tr class="v-{}"><td><b>{}</b><div class="loc">{}</div></td><td><span class="verdict">{}</span></td>'
    '<td class="j">{}</td><td class="p">{}</td></tr>'.format(
        "keep" if v.startswith("KEEP") else ("img" if "IMAGE" in v else "code"),
        E(s), E(w), E(v), E(j), E(p))
    for s, w, v, j, p in ROWS)

gens = "".join(
    '<tr><td class="gid">{}</td><td><b>{}</b><div class="loc">{}</div></td><td class="j">{}</td><td class="p">{}</td></tr>'.format(
        E(g), E(t), E(k), E(pr), E(d))
    for g, t, k, pr, d in GENS)

CSS = """
:root{--bg:#F7F4EF;--ink:#22221F;--mid:#6E6A63;--hair:#E2DDD4;--acc:#F2621A;--ok:#1E9E52;--card:#fff;
--mono:ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.55;
font-family:"Helvetica Neue",Inter,system-ui,Arial,sans-serif}
.w{max-width:1340px;margin:0 auto;padding:40px 24px 90px}
h1{font-size:25px;margin:0 0 6px;letter-spacing:-.02em}
.lede{color:var(--mid);max-width:98ch;margin:0 0 20px}
h2{font-size:16px;margin:34px 0 10px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--hair);border-radius:9px;overflow:hidden}
th{text-align:left;font-family:var(--mono);font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--mid);
font-weight:400;padding:8px 11px;border-bottom:1px solid var(--hair);background:#FBFAF7}
td{padding:11px;border-bottom:1px solid var(--hair);vertical-align:top}
tr:last-child td{border-bottom:0}
.loc{font-family:var(--mono);font-size:10.5px;color:var(--acc);margin-top:2px}
.verdict{font-family:var(--mono);font-size:9.5px;letter-spacing:.08em;border:1px solid var(--hair);
border-radius:99px;padding:3px 8px;white-space:nowrap}
tr.v-keep .verdict{color:var(--ok);border-color:var(--ok)}
tr.v-img{background:#FEF6F0}tr.v-img .verdict{color:#fff;background:var(--acc);border-color:var(--acc)}
tr.v-code .verdict{color:var(--acc);border-color:var(--acc)}
.j{color:var(--mid);font-size:13px}
.p{font-size:13px}
.gid{font-family:var(--mono);font-weight:700;color:var(--acc)}
.note{background:var(--card);border:1px solid var(--hair);border-left:2px solid var(--acc);border-radius:8px;
padding:12px 15px;color:var(--mid);max-width:108ch;margin:14px 0}
"""

doc = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
       '<meta name="viewport" content="width=device-width,initial-scale=1">'
       "<title>Illustration audit and image requests</title><style>" + CSS + "</style></head><body>"
       '<div class="w"><h1>Illustration audit: what stays, what I upgrade, what I need from you</h1>'
       '<p class="lede">Every major visual surface, judged against the endpoint-controls hero: drawn frames filled '
       "with real things. Verdicts come in three kinds. KEEP means it already works. UPGRADE IN CODE means I make it "
       "hybrid with assets that already exist in the repo (cast photos, app logos, the plum wallpaper) and need "
       "nothing from you. NEEDS YOUR IMAGE means the surface wants a photograph that does not exist yet; the exact "
       "prompt or request is in the shopping list below.</p>"
       '<div class="note">Ratio worth noting: of 18 surfaces, 6 already pass, 8 I can upgrade with existing assets, '
       "and only 4 need new images. The cast system you approved for the endpoint hero (real faces, reused "
       "everywhere) is what makes most of this a code job instead of an art project.</div>"
       '<h2>The audit</h2><table><tr><th style="width:22%">Surface</th><th style="width:10%">Verdict</th>'
       '<th style="width:36%">Judgment</th><th>Plan</th></tr>' + rows + "</table>"
       '<h2>The shopping list: images to generate or supply</h2>'
       '<p class="lede">Prompts are written for your image generator, tuned to sit on the site\'s warm bone palette. '
       "Rules that apply to all of them: warm neutral backgrounds (they sit on #F7F4EF), soft studio light, no text "
       "or logos baked into the image, and sizes as listed so retina holds up. Send them back and I composite; "
       "suggest changes wherever my prompt reads wrong.</p>"
       '<table><tr><th style="width:5%">Ref</th><th style="width:22%">What</th><th style="width:46%">Prompt / request</th>'
       "<th>Delivery</th></tr>" + gens + "</table>"
       "</div></body></html>")

io.open("prototypes/content-copy/illustrations.html", "w", encoding="utf-8").write(doc)
print("wrote illustrations.html:", len(doc), "bytes |", len(ROWS), "surfaces,", len(GENS), "image asks")
