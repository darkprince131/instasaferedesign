# Image prompt — "Why it matters"

One image, for the section headed **"Protect your source code without slowing
your developers."** on `/solutions/secure-access-for-github` and
`/solutions/secure-access-for-gitlab`.

Written in the same prompt form as the Privileged Access hero, so the two
scenes come back as siblings. The difference between them is deliberate and
is the whole brief: Privileged Access is **one person, enormous blast radius,
extremely narrow control**. This one is **full speed on top, controlled path
underneath** — the protection must not read as an obstacle, because the
sentence it illustrates is "you should not have to choose".

Everything else in the section is drawn in code. This is the one raster,
because it is a scene with a person in it, and a person is the one thing the
site's SVG vocabulary cannot draw.

---

## The prompt

```
Create the hero illustration for the "Secure access to GitLab and GitHub"
solution page.

CORE CONCEPT:
Developer at full speed → code and pipelines held underneath → one narrow
controlled path, never in the developer's way.

Create a premium photorealistic enterprise editorial scene on a TRUE
transparent PNG background.

STYLE:
* Photorealistic professional South Asian software developer.
* Realistic physical objects and believable materials.
* Warm off-white, ivory, muted warm grey, charcoal and near-black.
* ONE accent colour only: burnt orange #F2480A.
* Soft natural lighting.
* Premium enterprise/security aesthetic.
* No cartoon styling.

PERSON:
One professional South Asian software developer at a plain desk, working at
a laptop at an unhurried, ordinary working pace. Relaxed posture. Seen from
behind or three-quarter; the face is not the subject and is not resolved in
detail. Nothing about the person suggests they are being checked, stopped or
waiting.

IN FRONT OF THE DEVELOPER:
Show three realistic physical enterprise resources, at a lower level than
the desk and set back from it:
* a source code repository, as physical storage
* a build and release pipeline, as physical machinery in a line
* production servers holding the deployment keys

These should look like believable physical infrastructure, not icons. The
infrastructure should feel substantial and consequential — clearly more
valuable than the single laptop above it.

CENTRAL SECURITY STORY:
A single narrow burnt-orange controlled path runs from the developer's
laptop down into the repository and on through the pipeline to the
production servers. It is the only route between the two levels.

The path must read as OPEN AND DIRECT for the developer and CLOSED to
everything else: the developer's own line is clean and uninterrupted, while
the infrastructure is otherwise sealed, with no second way in.

Around this narrow path, subtly physicalize the concepts of:
* identity
* device
* session
* recording
* revocation

These should NOT appear as floating labels or icons. Represent them through
restrained physical/security mechanisms integrated into the scene — for
example, a small inline control point on the path, an unobtrusive recording
device, a key that is held rather than displayed, and a single switch or
cut-off at the far end.

The developer must never appear to be interacting with any of these
mechanisms. They sit below and behind the work, not between the developer
and the laptop.

COMPOSITION:
* Developer and laptop toward the upper left.
* One narrow controlled orange path descending through the middle.
* Repository, pipeline and production servers toward the lower right.
* Clear vertical separation between the working level and the
  infrastructure level, with calm empty space between them.
* Security control should feel precise rather than decorative, and quiet
  rather than prominent.

DO NOT:
* create a giant lock
* create a shield
* create floating 3D cards
* create holograms
* create glowing network spheres
* create cartoon icons
* create random floating objects
* create a dashboard
* create a barrier, gate, wall or queue in front of the developer
* show the developer blocked, waiting or looking at a warning
* add text
* add code that reads as real code
* add usernames
* add statistics
* add fake permissions
* add timestamps as UI
* add product claims
* add logos
* add any GitLab or GitHub mark
* invent technical capabilities

TRANSPARENCY:
TRUE transparent PNG with alpha.
No background rectangle.
No room background extending to the edges.
No floor or wall touching the canvas boundary.
ABSOLUTELY NOTHING IS CROPPED.
Leave generous transparent margin around the developer, laptop,
infrastructure, cables, orange path and every other object.
```

---

## Two things to watch in the result

- **The path must not read as a barrier.** If the orange runs *between* the
  developer and their laptop, or if the developer appears to be waiting at
  it, the image says the opposite of the headline. The path belongs below
  the desk, not across it.
- **No GitLab or GitHub mark.** Both are trademarks and the page already
  carries its own trademark note. The scene is about source code, not about
  a vendor's logo.

## Where to put the file when it comes back

`public/solutions/hero/gitlab-github-why.webp`, plus a
`gitlab-github-why-1024.webp`. Send me the final pixel dimensions and I will
wire it — the renderer holds each slug's real size, because the existing
hero scenes are not one uniform ratio.

## The four cards in the same section

No art needed. They take Phosphor glyphs, already wired:

| Card | Glyph | Why |
|---|---|---|
| Your product | `Cube` | a built thing with volume and history |
| Your path to production | `ArrowsLeftRight` | the connection to cloud and servers |
| Your releases | `Notepad` | what is written down and shipped |
| Your trust | `ShieldCheck` | the keys other people hold |
