# InstaSafe Zero Trust — page kit for {{PARTNER_NAME}}

A complete, self-contained product page you can host on your own site. Kit
{{KIT_VERSION}}, generated {{GENERATED}}.

It is plain HTML, CSS and JavaScript. No React, no build step, no package
install, and **no external request of any kind** — no webfont, no CDN, no
analytics tag. Your IT team can read all three files in ten minutes.

---

## What is in the zip

| File | What it is |
|---|---|
| `index.html` | The whole page, ready to upload as-is |
| `embed.html` | The same page as a fragment, to paste inside your own template |
| `assets/instasafe-partner.css` | All styling. Every rule is scoped to `.izp`, so it cannot affect your site |
| `assets/instasafe-partner.js` | The interactive parts. Optional — the page works without it |
| `assets/scenes/*.svg` | The six illustrations, the same artwork instasafe.com uses for those features |
| `assets/logos/*` | Customer marks, standards badges, review badges |
| `assets/instasafe-lockup.svg` | InstaSafe logo for light backgrounds |
| `assets/instasafe-lockup-white.svg` | InstaSafe logo for dark backgrounds |
| `partner.json` | What this copy was generated with (slug, campaign tags, date) |

## Option 1 — host it as its own page (simplest)

1. Upload the whole folder to your web server, for example to
   `/instasafe/`.
2. Open `https://your-domain/instasafe/` to check it.

That is all. `index.html` already points at `assets/…` relative to itself, so
the folder works wherever you put it.

## Option 2 — paste it into your own template (CMS, WordPress, HubSpot…)

1. Upload the `assets/` folder somewhere public, for example
   `/wp-content/uploads/instasafe/`.
2. Create a new page in your CMS and paste the contents of `embed.html` into a
   raw-HTML / custom-HTML block.
3. In what you pasted, fix the three asset paths to match step 1 — the
   `<link rel="stylesheet" …>`, the `<script src="…">` and the two logo
   `<img src="…">` tags. They are at the very top and the very bottom of the
   file.

The markup is wrapped in a single `<div class="izp">`. Everything is scoped to
that class and the page sets its own width from the container it sits in, so it
adapts to a narrow content column as well as to a full-width template. It will
not restyle your header, footer or anything else.

### If your template is dark

Add `data-izp-theme="dark"` to the wrapper:

```html
<div class="izp izp--page" data-izp-theme="dark" data-izp-partner="{{PARTNER_SLUG}}">
```

The standalone `index.html` follows the reader's own light/dark system setting.
An embedded copy stays light unless you ask for dark, because a dark block
inside a light page reads as a bug.

## What you may and may not change

**Please do change:** your company name, contact link, region, and anything
about how you sell or support it. Add your own sections above or below ours.

**Please leave alone:** the product facts, the specification numbers, the
illustrations, and the InstaSafe logo files. If a number is wrong or out of date, tell us and we will
reissue the kit — numbers that drift between partner sites cost us both
credibility on a technical call.

**Do not** add `rel="nofollow"` to the InstaSafe links, and do not route them
through a redirect service. They carry the campaign tags below, which is how we
credit you.

## How we credit you

Every link to instasafe.com in this page is already tagged:

```
utm_source={{UTM_SOURCE}}
utm_medium={{UTM_MEDIUM}}
utm_campaign={{UTM_CAMPAIGN}}
utm_content=<which link on the page>
```

So a demo request that starts on your page arrives in our analytics and our CRM
attributed to **{{PARTNER_NAME}}**, down to which link was clicked. Nothing is
tracked on your side by this kit — there is no script that phones home, and no
cookie is set.

If you want a separate campaign for a specific push (an event, a mailshot), ask
us for a second copy with its own `utm_campaign` and we will generate it.

## The customer logo wall

The "Who already runs it" section carries customer marks already published on
instasafe.com. If your legal team would rather a third-party page did not
reproduce them, delete that `<ul class="izp-logos">` block — nothing else on the
page depends on it, and the standards and review badges below it can stay.

## Accessibility and browsers

Built to WCAG 2.2 AA: contrast checked in both themes, 44px minimum touch
targets, full keyboard operation of the tabs, the step-through and the
comparison switch, and it respects "reduce motion".

Works in every current browser. In older browsers without container queries it
falls back to a single-column layout that still reads correctly.

## Questions

Partner team: [partners@instasafe.com](mailto:partners@instasafe.com)
Product site: <https://instasafe.com/>
