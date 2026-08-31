# Go-live runbook — keys, where each one comes from, where each one goes

Everything needed to get the lead proxy onto instasafe.com and finish the token rotation, in order,
with no step assumed.

There are **five** separate keys involved and they are easy to confuse. Read the table first.

---

## The five keys

| # | Key | What it unlocks | Where you get it | Where it goes | Secret? |
|---|---|---|---|---|---|
| 1 | `Instasafe.com.pem` | your laptop → the EC2 box | Already on your machine: `C:\Users\Darkprince131\Downloads\Instasafe.com.pem` | Nowhere. Used with `ssh -i` | Yes |
| 2 | **Deploy key** (`id_ed25519`) | the EC2 box → GitHub | Does not exist yet. You create it **on the box** in step 1 | Public half → GitHub. Private half never moves | Private half yes |
| 3 | Turnstile **site key** | shows the widget | Already known: `0x4AAAAAAEitoSYFSadw6qXB` | `.env.local` on the box | **No** — public by design |
| 4 | Turnstile **secret key** | server-side verification | dash.cloudflare.com → Turnstile → "InstaSafe lead forms" | `.env.local` on the box | Yes |
| 5 | Four **Zoho v2 tokens** | posting leads to the new forms | You have them (Website Demo Form v2 / Website Partner Form v2) | `.env.local` on the box | Yes |

**Key 1 and key 2 are both SSH keys and they are not the same thing.** Key 1 already exists and lets
*you* reach the box. Key 2 does not exist yet and lets *the box* reach GitHub. Creating key 2 does
not touch key 1.

---

## Step 1 — let the box pull from GitHub again

The repo went private, and the box authenticates to GitHub over HTTPS with no stored credentials, so
`git fetch` now fails and `deploy.sh` aborts on its first line. This step fixes that permanently.

### 1a. Open a terminal on your Windows machine and SSH in

```bash
ssh -i "C:/Users/Darkprince131/Downloads/Instasafe.com.pem" ubuntu@3.108.204.3
```

Everything from here to the end of step 1 runs **on the box**. Your prompt will say `ubuntu@ip-...`.

### 1b. Create the deploy key

```bash
ssh-keygen -t ed25519 -C "instasafe-app-box deploy" -f ~/.ssh/id_ed25519 -N ""
```

`-N ""` means no passphrase — required, because an unattended deploy script cannot type one.

### 1c. Print the PUBLIC half

```bash
cat ~/.ssh/id_ed25519.pub
```

One line, starting `ssh-ed25519 AAAA...` and ending `instasafe-app-box deploy`. **Copy the whole
line.** This is the half that is safe to share. The other file, `~/.ssh/id_ed25519` with no `.pub`,
is the private half — it never leaves the box and you never need to open it.

### 1d. Paste it into GitHub

1. <https://github.com/darkprince131/instasaferedesign>
2. **Settings** (top tab bar of the repo, not your account settings)
3. Left sidebar → **Deploy keys** (under the "Security" group)
4. **Add deploy key**
5. **Title**: `instasafe app box (3.108.204.3)`
6. **Key**: paste the line from 1c
7. **Leave "Allow write access" UNCHECKED.** The box only ever pulls. An unchecked box means a
   stolen key cannot rewrite your repo.
8. **Add key**

> Deploy key, not a personal access token: it is scoped to this one repository, it is read-only, it
> never expires, and revoking it is one click that affects nothing else.

### 1e. Point the box at SSH and prove it works

Back on the box:

```bash
cd ~/instasaferedesign
git remote set-url origin git@github.com:darkprince131/instasaferedesign.git
ssh-keyscan github.com >> ~/.ssh/known_hosts
git ls-remote origin -h refs/heads/main
```

The last command **must print a commit sha followed by `refs/heads/main`**. If it asks for a
username or says "Permission denied (publickey)", the key was not added correctly — fix it here.
Do not continue until this prints a sha.

---

## Step 2 — put the secrets on the box

Still on the box:

```bash
nano ~/instasaferedesign/.env.local
```

That file already contains `GHOST_API_URL`, `GHOST_CONTENT_KEY` and `NEXT_PUBLIC_GTM_ID`. **Leave
those alone.** Move to the end and add six lines:

```bash
ZOHO_DEMO_XNQSJSDP=<Website Demo Form v2 xnQsjsdp>
ZOHO_DEMO_XMIWTLD=<Website Demo Form v2 xmIwtLD>
ZOHO_PARTNER_XNQSJSDP=<Website Partner Form v2 xnQsjsdp>
ZOHO_PARTNER_XMIWTLD=<Website Partner Form v2 xmIwtLD>
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAEitoSYFSadw6qXB
TURNSTILE_SECRET_KEY=<from dash.cloudflare.com>
```

Save with `Ctrl+O`, `Enter`, then `Ctrl+X`.

Rules that matter:

- **No quotes, no spaces around the `=`.** `ZOHO_DEMO_XNQSJSDP=abc123`, never
  `ZOHO_DEMO_XNQSJSDP = "abc123"`.
- **All four Zoho values, or none.** Three out of four means the fourth silently falls back to the
  old token, which keeps working until you deactivate the old forms and then loses every lead in
  silence. Step 4 is what catches this.
- **Both Turnstile keys, or neither.** Site key alone renders a challenge nobody checks. Secret
  alone refuses every lead, because the browser has no widget to produce a token with.

### Where the Turnstile secret comes from

<https://dash.cloudflare.com> → **Turnstile** → widget **"InstaSafe lead forms"** → **Settings**.
The secret key is shown there; if it is masked, there is a **Rotate secret key** option that gives
you a fresh one. The site key on the same screen should read `0x4AAAAAAEitoSYFSadw6qXB` — if it does
not, use what the dashboard says and tell me, because the value in this repo is then wrong.

---

## Step 3 — update Caddy's CSP

Turnstile loads a script from `challenges.cloudflare.com` and renders in an iframe from the same
host. The live Content-Security-Policy allows neither, so the widget would be blocked and simply
never appear — which looks exactly like a wrong site key.

**Do not copy this repo's Caddyfile over the live one blindly.** Diff first, always:

```bash
sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak
sudo nano /etc/caddy/Caddyfile
```

Find the long `Content-Security-Policy` line and make two edits:

- in `script-src`, after `https://tag.clearbitscripts.com`, add ` https://challenges.cloudflare.com`
- in `frame-src`, after `https://www.youtube-nocookie.com`, add ` https://challenges.cloudflare.com`

Then:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile
echo "validate exit: $?"
sudo systemctl reload caddy
```

**Check the exit code on its own line as above.** Never pipe `caddy validate` through `grep` — it
masks the failure and a broken config sails through into a reload.

If you skip this step entirely, everything else still works; only Turnstile is inert.

---

## Step 4 — push, then deploy

On **your machine**, push the work:

```bash
git push origin main
```

On **the box**, deploy detached — `pm2 restart` inherits stdout and will hang a plain SSH session
forever:

```bash
nohup bash -lc "~/deploy.sh > ~/deploy.log 2>&1" >/dev/null 2>&1 & echo launched
```

It takes 12–15 minutes. The TypeScript phase sits for many minutes at high CPU and SSH may time out
during it — that is the box under load, not a failure. Poll:

```bash
grep -E "\[deploy\]|Failed to compile|Type error|npm ERR" ~/deploy.log | tail -4
```

Wait for `[deploy] Done.`

---

## Step 5 — verify before you break anything

```bash
curl https://instasafe.com/api/lead/
```

Expected:

```json
{
  "ok": true,
  "forms": [
    { "form": "demo",    "source": "env", "xnQsjsdp": "...", "xmIwtLD": "..." },
    { "form": "partner", "source": "env", "xnQsjsdp": "...", "xmIwtLD": "..." }
  ],
  "turnstile": "verifying"
}
```

Read it carefully:

- **Every form must say `"source": "env"`.** `"fallback"` or `"mixed"` means a variable did not
  arrive. **Stop. Do not do step 6.**
- **`"turnstile": "verifying"`** means the secret arrived. `"off"` means it did not, however
  convincing the widget looks on the page.
- If you see `xnQsjsdp: "8127e39a"` (demo) or `"437b14be"` (partner), those are the fingerprints of
  the **old** tokens — the env var silently did not take.

To prove the fingerprints are the pair you meant, hash a v2 token on your machine and compare the
first eight characters:

```bash
printf %s '<the v2 token>' | sha256sum
```

Then submit the demo form and the partner form as a real person and confirm each lands in Zoho —
the partner one should produce a Lead, a Channel Partners org, and a Contact linked to it. Delete
the test records.

---

## Step 6 — deactivate the old Zoho forms

**Only after step 5 is completely clean.** This is the click that finally kills the harvested
tokens, git history included.

Zoho CRM → **Setup** → **Developer Space** → **Webforms** → deactivate:

- **Website Demo Form** — id `1379240000080652085`
- **Website Partner Form** — id `1379240000131983001`

Deactivate, do not delete — a deactivated form can be turned back on if something was missed.

Watch the demo and partner forms for the next day. Zoho returns `302` to the returnURL whether a
token is valid or nonsense, so a mistake here does not surface as an error anywhere: it surfaces as
leads quietly not arriving. That is what step 5 exists to prevent, and why it is worth doing
properly.

---

## Rolling back

| Symptom | Action |
|---|---|
| Deploy fails at `git fetch` | The deploy key is wrong. Redo 1d/1e. Nothing was changed on the site. |
| Site up, leads not arriving | `curl https://instasafe.com/api/lead/`. Any `"fallback"` → fix `.env.local`, redeploy. |
| Leads stopped right after step 6 | Reactivate both old forms in Zoho. That restores the old tokens immediately. |
| Turnstile widget missing | CSP (step 3), or the site key is not in the build — it is baked at build time, so a pm2 restart is not enough, it needs a redeploy. |
| Caddy will not reload | `sudo cp /etc/caddy/Caddyfile.bak /etc/caddy/Caddyfile && sudo systemctl reload caddy` |
