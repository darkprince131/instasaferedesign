# InstaSafe Boot Client — content draft

**Status:** the marketing page is BUILT and in the tree at `/solutions/usb-boot-client`
(components/izpages/solutions/data-g.tsx). It carries only the facts confirmed in the walkthrough;
every `[CONFIRM]` below is deliberately absent from the page and is what the knowledge-base SOP
still needs before it can go up. Nothing is deployed.

**Changed 2026-12-09, on review feedback.** The base distribution is no longer named anywhere, on
the page or in this document: naming it dates the page to whatever the image was built on that
month and advertises an upstream we cut down rather than the thing we ship. And the page now says
the image carries more than one remote desktop client, because the latest build adds another. It
does NOT name either client — which products they are was never established, and a guessed product
name on a page security teams read is the one mistake this build set out not to make. The rows are
written so that only the value strings change the day it is confirmed. Facts below come from a product walkthrough on
7 December 2026 plus the written SOP and screenshots that are still to arrive. Every line marked
**[CONFIRM]** needs an answer from engineering before this goes live.

**Positioning rule for this page:** this is a standard capability of the platform, available to any
customer who asks for it. The page never says it was built for a deployment, never names or hints at
an account, sector or regulator, and never uses the word "pilot". Write it the way the agent pages
are written: here is the thing, here is what it stops, here is how you roll it out.

---


## Settled by the KB article, 2026-12-10

The guide *Accessing a remote desktop session with the InstaSafe Boot Client* arrived as a .docx
and is now the source of fact for this page. **The page does not link to it** (DJ's instruction) —
it is what the copy was checked against, not somewhere the page sends a reader.

What it closed:

- **The image is InstaSafe OS**, built by InstaSafe, delivered as an ISO, written to a USB drive
  with a USB writing tool. The page uses that name. The upstream distribution stays in the KB and
  off the marketing page.
- **Two applications, not more**: the InstaSafe ZTNA agent and *one* remote desktop client.
- **"Another RDP option" was the Protocol selector**, not a second product. In the client you set
  Protocol to "RDP — Remote Desktop", then give host, port and credentials. An earlier pass read
  the feedback as a second client and wrote the whole page in the plural; that is corrected.
- **There is no browser.** Confirmed, and the page says so in three places.
- **It boots straight into InstaSafe OS** with nothing to answer. Boot menu keys commonly F12, F9
  or Esc.
- **Policy binds the client**: a host outside the access policy will not connect even with valid
  credentials for it. This is now a capability row and a card.
- **Sign-in order**: tenant sign-in domain → tenant sign-in page → the customer's IdP where there
  is one (Entra ID is the KB's example) → agent reports Connected.

Still open, and still off the page. The KB names the first two as depending on the customer's own
configuration and tells the reader to confirm them:

- clipboard and drive redirection
- how a session appears in the logs
- persistence or read-only behaviour of the drive
- UEFI Secure Boot behaviour
- wireless firmware coverage
- a tested minimum drive size

The question list below is reduced accordingly: items 1, 2 and 3 are answered.


## 1. Naming

Recommended: **InstaSafe Boot Client**.

Avoid **Secure Boot** and **Trusted Boot** in the product name. Both are established UEFI and TPM
terms and a reviewer will read the page as a firmware claim we are not making. Avoid "container" in
the headline too, for the same reason in the opposite direction: the isolation here is a separate
operating system, not a container runtime, and saying container invites a Docker question.

Other names considered, and why not:

| Name | Problem |
|---|---|
| InstaSafe Secure Boot | Collides with UEFI Secure Boot |
| InstaSafe Trusted Boot | Collides with measured boot and TPM attestation |
| InstaSafe Live USB | Accurate, but "live" reads as live streaming to a buyer |
| InstaSafe Clean Room | Evocative, means nothing to a procurement form |
| InstaSafe Bootable Workspace | Fine as a subtitle, long for a nav label |

Nav label: **Boot Client**. Full lockup in body copy: **InstaSafe Boot Client**.

---

## 2. What it is, in one paragraph

A hardened Linux image, delivered as an ISO, written to a USB flash drive. The user boots their own
laptop from that drive instead of from its installed Windows. The image carries two applications and
nothing else: the InstaSafe ZTNA agent, and a remote desktop client. The user connects to a network,
signs in to InstaSafe with their normal credentials, the tunnel comes up, and they reach their work
desktop over RDP. When they pull the drive out and reboot, the laptop is their laptop again and the
session leaves nothing behind.

The point is what is **not** running. The installed OS, its browsers, its downloads folder, its
scheduled tasks, its unapproved software and anything that has already compromised it are all powered
off for the duration of the session. The work desktop is reached from a machine that has no local
state to steal and no local software to exploit.

---

## 3. The problem it solves

Lead with the scenario, not the feature. Plain words.

> An administrator or a developer needs a work desktop from a laptop you do not manage. Their own
> machine, a contractor's machine, a machine in a shared office. You can wrap the connection in a
> tunnel and still be handing a compromised endpoint a path to a production system. Device posture
> checks tell you the machine is dirty. They do not give the person a clean one to work from.

Three failure modes to name on the page, each in a sentence, no numbering (house rule):

- **Malware already on the personal machine.** Credential stealers and remote-access tools do not
  care that the connection is zero trust. They ride the session the user opens.
- **A machine you are not allowed to manage.** Contractors, auditors, partner staff and the
  consultant on a three-week engagement. No agent, no MDM, no posture signal worth trusting, and no
  standing to demand any of it.
- **Nothing to lose by stepping around the rules.** When the only compliant path is slow, people use
  the personal machine anyway. A boot drive is faster than a laptop shipment and leaves nothing to
  work around.

---

## 4. How it works

Four steps on the page, as a flow, not a numbered list of controls.

1. **The image is built for the customer.** A hardened Linux base, cut down to the clients. The gateway
   address is baked in, so the user has nothing to configure. **[CONFIRM]** what else is baked in:
   gateway URL only, or tenant ID, or a device certificate?
2. **The drive is written once and handed out.** Rufus on Windows, or the equivalent on macOS and
   Linux. The drive is reusable and interchangeable; it holds no user data.
3. **The user boots from it.** Boot menu key, pick the USB device, the InstaSafe image starts. The
   installed operating system never loads.
4. **Sign in, then work.** Connect to a network, authenticate the agent, the tunnel comes up, the
   remote desktop client reaches the assigned machine. Policy is the policy you already wrote. The
   boot client is a cleaner place to stand, not a second rulebook.

Diagram for this fold, per the three-outcomes rule: one artifact, and it should be a **two-state
machine drawing**, not a flowchart. Same laptop twice. Left, lid open on its own Windows with a
clutter of processes and one of them red, an arrow reaching past the tunnel into a server. Right, the
same laptop booted from the drive, the clutter greyed out and inert underneath, one clean line out.
The honest claim is visual: the red thing is still on the disk, it is just not running.

---

## 5. What it stops, and what it does not

This section is the credibility of the page. Write the limits in, do not let a reviewer find them.

**It stops:**

- Malware resident in the installed operating system, because that OS is not running.
- Keyloggers, screen scrapers and clipboard thieves installed as software on the host.
- Data at rest left behind by the session, because the session does not write to the local disk.
  **[CONFIRM]** is the image genuinely non-persistent, or does it carry a writable partition?
- Unapproved local software reaching the tunnel, because there is no unapproved local software.
- Browser-borne risk on the endpoint, because the image has no browser. **[CONFIRM]** still true, or
  is a locked-down browser an option for customers who need web apps?

**It does not stop:**

- Firmware and UEFI-level implants, or a hardware keylogger between the keyboard and the board.
  Booting a different OS does not touch either.
- Anything the user is authorised to do once signed in. This is isolation, not least privilege. The
  authorisation still comes from the trust engine.
- Shoulder surfing, a phone camera, or the person themself.

State it plainly on the page. A buyer who has read one hardening guide will ask about firmware, and
the page that answered first wins the question.

---

## 6. Where this lives on the site

Recommendation: **one feature page** plus **one how-to**, and cross-links from the three solution
pages whose buyers are already looking for this.

| What | Where | Why |
|---|---|---|
| The page, built | `/solutions/usb-boot-client` | BUILT. Runs on the SolutionPage renderer, same section vocabulary and layout as the GitLab/GitHub page, with the contents rail on. Linked from the Solutions nav pane, the footer Solutions track and the sitemap page. |
| How-to, admin and user steps | Support docs, see section 8 | A procedure belongs in docs, not in a marketing fold. |
| Cross-link | `/solutions/byod` | Exactly this buyer. The honest answer to "what if the personal machine is already dirty". |
| Cross-link | `/solutions/third-party-access` | Contractor and partner access, no agent on their machine. |
| Cross-link | `/solutions/vdi-alternative` | The comparison a VDI buyer will make anyway. Answer it before they do. |
| Cross-link | `/solutions/privileged-access` | Admin workstations. The strongest version of the argument. |

Routing note for whoever builds it: the route has to be added to `lib/indexable.ts` and
`lib/site-ia.ts` together, or the prebuild link audit fails. Same trap as the SSO page.

### What was built, fold by fold

Hero (rotating exploded drive) · why it matters · the problem, with a running/not-running panel ·
where the usual answers stop · how it works · **what is on the drive**, the annotated figure ·
benefits · what it stops · honest scope · rolling it out, two tracks · what ships in the image ·
use cases · FAQ · related · CTA.

### The hero figure

`components/iz-fx/ExplodedUsb.tsx` + `usb-geometry.ts` + `explodedusb.css`, review surface at
`/dev/usb`. A USB-A flash drive taken apart over a lit circuit field, turning.

Not the technique the exploded laptop uses. That one is a generated isometric projection scrubbed
by scroll, which is a picture of one camera angle and therefore cannot turn. This is real CSS 3D:
every part is drawn once in PLAN view and the camera is `rotateX` + `rotateZ` on one preserve-3d
rig, so the drawing is angle-independent. Three things are worth knowing before touching it.

- **It swings, it does not spin.** A full 360 puts the etched mark and every part legend upside
  down for half of each cycle. It oscillates between two three-quarter angles instead.
- **Each part is drawn several times.** A plane has no thickness and reads as paper at 40° off
  axis. Each part is `t` slices on its own local Z; the top one carries the linework, the ones
  under it are darker silhouettes, and that is what makes it a solid that occludes what is below.
- **One design-pixel var does the responsive work.** `scale()` takes a number and a container
  query gives a length, so the conversion is `--ux-u` and every offset is `number x --ux-u`.

---

## 7. FAQ, with answers to confirm

- **What is in the image?** A hardened Linux base, the InstaSafe ZTNA agent and the remote
  desktop clients. No browser, no office software, no package manager exposed to the user.
  **[CONFIRM]** the exact inventory. The base distribution is deliberately NOT named on the page:
  see the note in data-g.tsx.
- **What hardware does it run on?** **[CONFIRM]** 64-bit x86 confirmed. ARM laptops? Macs with Apple
  silicon, which cannot boot a foreign OS at all and need to be excluded explicitly on the page.
- **Does it work with Secure Boot turned on?** **[CONFIRM]** This is the first question any
  Windows-estate admin asks. If the image is unsigned, the user has to disable Secure Boot in
  firmware, which is a real and awkward answer we should give honestly rather than skip.
- **Wi-Fi on a borrowed laptop?** **[CONFIRM]** which wireless chipsets the image carries firmware
  for. Linux distributions split non-free firmware out, and a laptop that cannot reach a network is a dead drive.
- **Does MFA still apply?** Should be yes, same agent, same policy. **[CONFIRM]**
- **Is the session recorded or audited?** **[CONFIRM]** does it appear in the access log the same way
  an agent session does, and can an admin tell a boot-client session apart from a normal one?
- **Can a user copy files between the remote desktop and the USB drive?** **[CONFIRM]** drive
  redirection and clipboard behaviour in the shipped RDP client, and whether it is configurable.
  This is a data-exfiltration question and a reviewer will ask it in those words.
- **What if the drive is lost?** Nothing on it but the image, and the credentials are not in it. Say
  so. **[CONFIRM]** whether anything identifying is written to the drive.
- **How is it updated or expired?** **[CONFIRM]** reissue cadence, and whether an old image can be
  refused at the gateway.
- **How many drives, and what does it cost?** **[CONFIRM]** with Sandip. No per-user figures on the
  page either way, per the house rule.

---

## 8. How-to draft, for docs

Two audiences, two procedures. Keep them apart.

### For the administrator: write the drive

Prerequisites

- The InstaSafe Boot Client ISO, from your InstaSafe contact. **[CONFIRM]** whether this will be a
  portal download or issued per customer.
- A USB flash drive. **[CONFIRM]** the real minimum size. Do not borrow a figure from anyone else's
  documentation.
- A USB writing tool. Rufus on Windows is what we test with. **[CONFIRM]** a tested macOS and Linux
  path, or say Windows only and mean it.

Steps

1. Download the ISO and verify it against the published checksum. **[CONFIRM]** we publish one. If
   we do not, we should, before this page goes up.
2. Insert the flash drive. Everything on it will be erased.
3. Open Rufus and select the ISO under **Boot selection**.
4. Choose the partition scheme to match the machines that will boot it: GPT for UEFI, MBR for legacy
   BIOS. **[CONFIRM]** which we recommend as the default.
5. **[CONFIRM]** the remaining Rufus settings we want documented: file system, volume label, cluster
   size. Mohit's SOP screenshots will settle this. Do not guess them.
6. Click **Start** and confirm the warning. Writing takes a few minutes.
7. Eject the drive when Rufus reports it is ready.

### For the user: boot and connect

1. Shut the laptop down fully. Not sleep, not restart from a locked screen. **[CONFIRM]** whether
   Windows Fast Startup has to be turned off first, which it usually does.
2. Insert the drive and power on, pressing the boot menu key for the machine. Include a short table
   of the common keys: F12, F9, F10, Esc, F2.
3. Pick the USB device from the boot menu. The InstaSafe workspace starts.
4. Connect to a network, wired or wireless.
5. Open the InstaSafe agent and sign in with your usual credentials and second factor.
6. When the tunnel is up, open the remote desktop client and connect to your assigned machine.
7. To finish, shut down and remove the drive. The laptop starts normally next time.

Troubleshooting entries to write once the facts are in: the boot menu does not list the drive,
Secure Boot refuses the image, no wireless adapter, the agent cannot reach the gateway.

---

## 9. Copy, to pick from

### Headline options

1. **Boot into a clean machine.**
   Sub: Your laptop, powered off. A hardened InstaSafe workspace in its place, with your work desktop
   one sign-in away.
2. **The safest endpoint is one that is not running.**
   Sub: A USB drive turns any laptop into a single-purpose terminal. Nothing installed on it loads,
   and nothing from your session stays behind.
3. **Let people work from machines you do not manage.**
   Sub: Contractors, admins, personal laptops. One drive, one clean operating system, your policy
   unchanged.
4. **A dirty laptop does not have to mean no access.**
   Sub: Posture checks tell you a machine is unsafe. The boot client gives the person a safe one to
   work from instead.

Recommendation: 1 for the feature page, 3 for the cross-links on the solution pages, 4 for the
BYOD page specifically because it answers that page's open question.

### Supporting lines, reusable

- Two applications and nothing else. The agent, and a remote desktop client.
- The compromise stays on the disk. It just never gets a chance to run.
- Nothing to install, nothing to manage, nothing left on the machine afterwards.
- Pull the drive out and it is their laptop again.
- Hand someone a drive instead of shipping them a laptop.

### CTA

Primary: **Book a demo**. Secondary: **See how it is deployed**, to the how-to.
Hold the CTA until section 9 answers whether this is sold or available on request.

### Words to keep off the page

- "Secure Boot", "trusted boot", "attestation". Firmware claims we are not making.
- "Containerised". The isolation is a separate operating system. Saying container invites the wrong
  question and is technically wrong here.
- "Air-gapped". It is on a network by design.
- "Unhackable", "complete protection", anything section 5 contradicts two folds later.
- Any count-as-evidence phrasing. Not "three ways the boot client protects you".

---

## 10. Open items

### Ask Mohit these, in these words

Send them as a list and ask for one line against each. The first three are the ones that are
holding copy; the rest fill the FAQ.

1. **Which remote desktop clients are in the latest image, by name and version?** The page now says
   there is more than one and does not name either, because the product was never established. Give
   me the names and I will put them in.
2. **Does the latest image still have no browser at all?** If a browser has been added, even a
   locked-down or kiosk one, tell me — the page says "the image has no browser" in three places and
   that becomes false the moment one is in there.
3. **Was the Debian release ever meant to be on screen for the user?** The feedback was to remove
   the Debian Bookworm screen. The page no longer names any distribution. Confirm the boot sequence
   itself does not show one either, or say what the user does see when the image starts.
4. **Does the image write anything to the USB drive or to the laptop's disk during a session?** In
   other words, is it read-only, and does a second session start clean?
5. **What happens on a machine with UEFI Secure Boot turned on?** Does the image boot, or does the
   user have to turn Secure Boot off in firmware first?
6. **Which wireless chipsets have working drivers in the image?** A borrowed laptop that cannot
   reach a network is a drive that does nothing.
7. **What is the minimum USB drive size, tested?** Not a number from anyone else's documentation.
8. **Can a user move files between the remote desktop and the USB drive, or use the clipboard
   across the session?** Is either configurable per customer?
9. **How does a boot-client session appear in the access log?** Can an administrator tell one apart
   from an ordinary agent session?
10. **Is it one image per customer, or one image with configuration?** And how often is it
    reissued?
11. **The SOP and the screenshots.** Every screenshot will carry real hostnames, usernames and
    application names. Those have to be replaced with demo values before any of it is published,
    which is a redaction pass, not a crop.

### Also to convey

- **Biju's point** — DJ to supply. Nothing of it is on the page yet; tell me what it was and where
  it lands.
- Whether the walkthrough recording should become a page asset or stay internal.

For Sandip:

- Is this sold, bundled, or available on request? The page's CTA changes with the answer.
- Any customer-facing name preference before **Boot Client** is written into a route.

For us:

- Nothing on this page, in the OG card, in the image alt text or in the screenshots may identify a
  customer. Screenshots from the walkthrough will carry hostnames, usernames and internal
  application names. Every one of them has to be replaced with our own demo values before it is
  published. That is a redaction pass on Mohit's screenshots, not a crop.
