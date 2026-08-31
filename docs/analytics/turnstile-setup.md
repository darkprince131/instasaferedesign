# Turning Turnstile on

Cloudflare Turnstile is wired into both lead forms and **currently off**. Nothing about it is
half-built: with no keys set, no widget renders and the server skips verification, and every other
check in the proxy still runs. Setting two environment variables turns it on. There is no code
change.

This page is the whole procedure. It takes about ten minutes, and roughly seven of those are the
deploy.

---

## Why it shipped switched off

The rest of the screening — honeypot, fill-time floor, disposable-domain list, the bot-company
fingerprint, the rate limit — needs nothing from anybody. Turnstile needs a Cloudflare account, a
widget, a hostname, and two secrets on the app box. Making the deploy wait on all of that would have
held the fix that was ready.

So the default is: **both keys unset = Turnstile fully off.** That is a real, supported state, not a
broken one.

---

## 1. Create the widget

You need a Cloudflare account. **You do not need to move DNS or put the site behind Cloudflare** —
Turnstile works on any site, from any host. This is the thing most people assume and it is not true.

1. <https://dash.cloudflare.com> → **Turnstile** → **Add widget**
2. **Widget name**: anything — `instasafe.com lead forms` is fine.
3. **Hostnames**: add `instasafe.com`. Add `www.instasafe.com` as well if you want to be safe.
   - A hostname the widget is not registered for fails verification, so if you ever run the forms
     on a staging domain add that too.
   - **`localhost` is not needed** and will not help — see the local testing note below.
4. **Widget mode**: **Managed**. It challenges only what looks suspicious, and shows most visitors
   nothing but a brief tick. Do not pick *Interactive* — it makes every real person click a box to
   book a demo, which is a conversion cost paid on the wrong people.
5. Create it. Cloudflare shows you two values:
   - **Site Key** — public, goes in the browser
   - **Secret Key** — private, server only

---

## 2. Set the two variables

Both, together. They are a pair:

| Variable | Value | Where |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Site Key | build + runtime |
| `TURNSTILE_SECRET_KEY` | Secret Key | runtime only |

**Setting only one is worse than setting neither.**

- Site key with no secret → a challenge renders and is never checked. Theatre.
- Secret with no site key → the server demands a token the browser has no widget to produce, and
  **every lead is refused**.

On the app box, in the repo's `.env.local`:

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAEitoSYFSadw6qXB
TURNSTILE_SECRET_KEY=<from dash.cloudflare.com - never written down in the repo>
```

The widget already exists: **"InstaSafe lead forms"**, created 31 Aug 2026 on the
debajyoti@instasafe.com account, hostname `instasafe.com` with subdomains, mode Managed. Step 1
above is done; the site key is the real one.

`NEXT_PUBLIC_` values are **baked in at build time**, not read at boot. Editing `.env.local` and
restarting pm2 is not enough — it has to be a rebuild. `~/deploy.sh` does a full build, so a normal
deploy is what you want.

---

## 3. Deploy

Normal deploy. The CSP already allows Turnstile — `challenges.cloudflare.com` is in both `script-src`
and `frame-src` in `deploy/Caddyfile`. **If you are running an older Caddyfile, add it in both places
first**, or the widget is blocked by the header and silently never appears, which looks exactly like
a wrong key.

---

## 4. Check it actually works

Three checks, in order. The middle one is the one people skip and it is the one that matters.

**a. The widget is there.** Open `/book-a-demo/` and `/partners/#apply`. There is a small Cloudflare
box above the submit button. If there is not: the site key is not in the build (rebuild), or the CSP
is blocking it (browser console will say so explicitly).

**b. The server is actually verifying.** A widget that renders proves nothing about the secret. From
the app box:

```bash
curl -s -X POST https://instasafe.com/api/lead/ -H 'content-type: application/json' -d '{"form":"demo","firstname":"A","lastname":"B","company":"Test Co","email":"a@example.com","phone":"1","notes":"n","website":"","renderedAt":'"$(( $(date +%s) * 1000 - 8000 ))"',"turnstileToken":""}'
```

- `{"ok":false,"error":"challenge_failed"}` → **verification is on.** This is what you want.
- `{"ok":true}` → the secret is not set. The site key alone did nothing.

Quicker, and it answers the Zoho-token question at the same time:

```bash
curl https://instasafe.com/api/lead/
```

`"turnstile": "verifying"` means the secret arrived. `"off"` means it did not, however convincing
the widget looks on the page. The same response reports whether each Zoho form is on its env-var
tokens or the hardcoded fallback — see the spec for why that matters.

**c. A real submission still goes through.** Fill the demo form as a person and confirm the lead
lands in Zoho. Delete the test record.

---

## Local testing

The widget does not render on `localhost` unless you add a localhost testing key, and there is
little point: in a dev build the proxy prints the payload and sends nothing to Zoho anyway.

If you do want to exercise it, Cloudflare publishes dummy keys —
<https://developers.cloudflare.com/turnstile/troubleshooting/testing/> — including a pair that always
passes and a pair that always fails. Put them in your own `.env.local`. Never put a dummy key on the
app box.

---

## What Turnstile does and does not buy you

**Does**: stops a scripted client from using the site's own form endpoint. That is the hole the
honeypot and the fill-time floor only narrow.

**Does not**: stop the current wave. Those bots hold harvested Zoho tokens and post to
`crm.zoho.com` directly — they never touch this site, so nothing here is in their path. **Rotating
the Zoho forms is what ends it.** See the spam section of
[zoho-partner-form-spec.md](zoho-partner-form-spec.md).

---

## If Cloudflare is down

Verification fails **open**, deliberately: `turnstileOk()` in
[app/api/lead/route.ts](../../app/api/lead/route.ts) catches the network error, logs a warning, and
allows the lead. Everything else — honeypot, timing, domains, fingerprint, rate limit — still
applied. A real enquiry lost is worse than a bot admitted, and a Cloudflare outage should not close
the demo form.

The one case that fails **closed** is a missing token when a secret *is* configured. That is not an
outage, that is a client that never solved the challenge.

---

## Turning it back off

Unset both variables and rebuild. There is no other state to unwind.
