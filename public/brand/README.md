# InstaSafe brand assets

Everything in this folder is the current InstaSafe logo. Take what you
need; nothing here needs permission to use in an InstaSafe context.

Download the lot: `instasafe-brand-kit.zip`
Online: https://instasafe.com/brand/

## Which file

| You are making | Use |
|---|---|
| A web page, an SVG-capable design tool | `instasafe-lockup-color.svg` |
| A slide, a document, a banner | `png/instasafe-lockup-color-800.png` |
| An email signature | `instasafe-email-logo.png` (set its width to 180px) |
| An email signature on a dark band | `instasafe-email-logo-white.png` |
| A signature a recipient may read in Outlook dark mode | `instasafe-email-logo-onwhite.png` |
| An avatar, a favicon, a stage badge, a lanyard | `png/instasafe-mark-color-512.png` |
| An event backdrop, a pull-up banner, anything printed | the `.svg` — it has no resolution to run out of |

Three inks of each: **color** for light backgrounds, **white** for dark
backgrounds and photographs, **black** for single-colour printing, laser
etching and faxes.

## The rules that matter

1. **Do not retype the wordmark.** The lettering is outlined paths, not
   live text. Nothing on a recipient's machine has to have the font, and
   nothing reflows. Re-exporting it with live type is what made the
   lockup clip on Android, so do not do that.
2. **Do not recolour it.** Orange is `#F06823`, purple is `#652C8F`.
   If the logo will not sit on your background, change the background or
   use the white version.
3. **Leave clear space** of at least the height of the `I` in InstaSafe
   on all four sides.
4. **Do not stretch it.** Scale both dimensions together.
5. **Do not put the colour logo on a dark background** — use the white
   one. The purple half of the wordmark goes invisible.

## Email signature snippet

```html
<a href="https://instasafe.com/">
  <img src="https://instasafe.com/brand/instasafe-email-logo.png"
       width="180" alt="InstaSafe">
</a>
```

The file is 360px wide so it stays sharp on a retina screen while
rendering at 180. Keep the `width` attribute: Outlook on Windows ignores
CSS width and will otherwise render it at full size.

## original/

The glossy-sphere rasters that predate the vector masters. They are what
the Google Business Profile and older decks carry. Use them only when you
are matching existing material — for anything new, use the files above.

Regenerate this folder with `node lib/scripts/bake-brand-kit.mjs`.
