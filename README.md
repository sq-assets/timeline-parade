# Timeline parade (standalone Slow Parade)

A section pins and a line of cards glides across the screen as you scroll, joined by a thin track with a dot under each card, over a giant headline word. Made for a process ("How it works"), a brand story or milestones. All cards are the same height. Optionally, stickers explode out of the final card. Works on desktop and mobile.

### Content
A blog, one post per step:
- **Title:** step heading
- **First tag:** small label above it, e.g. `Step 1 · Before week 1`
- **Excerpt:** the step text
- **Thumbnail:** only used if `data-images="on"`

`data-order="oldest"` (default) shows the first post you published first, so publish Step 1 first.

### Settings
| Setting | What it does |
|---|---|
| `data-collection` | The blog |
| `data-order` | `oldest` (default) or `newest` first |
| `data-max` | Number of cards |
| `data-headline` (or an `<h2>`), `data-headline-color`, `data-headline-size` | Word behind |
| `data-font-name`, `data-font-url`, `data-font-weight` | Font for the word behind |
| `data-card-colors` / `data-card-text-colors` | Colours per card |
| `data-card-width` / `data-card-width-mobile` | Card width, % of screen (default 26 / 80) |
| `data-gap` | Space between cards, fraction of card width (default 0.2) |
| `data-y` / `data-y-mobile` | Height of the cards on screen, % from top (default 52; mobile uses `data-y` unless set) |
| `data-line`, `data-line-color`, `data-dot-color` | The track and markers (`off` to hide) |
| `data-marker` / `data-marker-size` | `star` (default) or `dot`; star size in px (default 26) |
| `data-explode`, `data-explode-count`, `data-explode-size` | `last` (default) = stars explode out of the last card as it reaches the middle; `off` to disable. Uses the last post's thumbnail as the sticker (falls back to a drawn star) |
| `data-explode-time` | How long the stars stay before fading, in seconds (default 3.2) |
| `data-stop` | `last` (default) = stops with the last card in the middle; `row` = cards settle into a centred row (when they fit, e.g. 4 cards at `data-card-width="22"`); `off` = glides all the way off |
| `data-hold` | How long it stays pinned at the end, in screens of scrolling (default 1) |
| `data-intro-block` | e.g. `#block-yui_…`: a normal text block in the section that fades out as the first card reaches it |
| `data-labels` | `off` hides the small tag labels |
| `data-headline-position` / `data-headline-offset` / `-mobile` | `top` sits the big word at the top, offset e.g. `14vh` (separate phone offset) |
| `data-intro-fade-mobile` | `off` (default) = the intro text stays put on phones; `on` = fades like desktop |
| `data-title-size`, `data-text-size` (+ `-mobile`) | Card heading/text sizes (defaults 1.5rem / .95rem, mobile 1.15rem / .85rem) |
| `data-images` | `on` = show each post's thumbnail on its card |
| `data-link` | `on` = cards link to their post / Source URL |
| `data-glow`, `data-glow-color`, `data-glow-strength`, `data-glow-size` | Card glow |
| `data-speed` | Higher = glides faster (less scrolling) |

Keep the section within one screen height so it can pin.

### Install

Paste into **Settings → Developer tools → Code injection → Footer**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sq-assets/timeline-parade@main/effect.css">
<script src="https://cdn.jsdelivr.net/gh/sq-assets/timeline-parade@main/effect.js"></script>
```

After changing a file here, jsDelivr can take up to 12 hours to update the live site. To force it straight away, purge it at https://www.jsdelivr.com/tools/purge

### Code Block

```html
<div class="parade"
  data-collection="/process"
  data-order="oldest"
  data-headline="HOW IT WORKS"
  data-headline-color="#F2AED1"
  data-font-weight="800"
  data-card-width="26"
  data-card-width-mobile="80"
  data-gap="0.2"
  data-y="52"
  data-line="on"
  data-dot-color="#ED6A5E"
  data-marker="star"
  data-marker-size="26"
  data-explode="last"
  data-explode-count="14"
  data-explode-size="110"
  data-explode-time="3.2"
  data-stop="last"
  data-hold="1"
  data-images="off"
  data-link="off"
  data-glow="on"
  data-glow-color="#ED6A5E"
  data-glow-strength="1"
  data-glow-size="25"
  data-speed="1">
</div>
```

Made by [Kill Vanilla Studio](https://www.killvanillastudio.com)
