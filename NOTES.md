# B.ONE PARFUMS — الدعسوقة · one-page demo

A single-page site to pitch the perfume brand behind
instagram.com/b.oneparfums, built in the identity visible in the photos the
owner sent. Plain HTML/CSS/JS, no build step.

## Files

- `index.html` — the page (RTL Arabic, one file)
- `styles.css` — all styling; palette and type tokens at the top
- `script.js` — mobile menu, hero slider, scroll reveal, WhatsApp links,
  `?static=1` / `?slide=N` render modes
- `assets/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` — 1408×1760 (4:5). The three
  product photographs the brand owner made for this page. They are the only
  product images on the site.
- `assets/lid.jpg` — 820×350, the gift-box lid, cropped from the open-box frame
  the owner sent earlier. A real photograph of their packaging.
- `shot-desktop-1440.png` — the full page at 1440 px width
- `shot-phone-390.png` — the full page at 390 px width

Open `index.html` in a browser. Fonts load from Google Fonts (Amiri, Almarai,
Cormorant Garamond, Great Vibes) with system fallbacks, so the page needs a
connection for its real typography. For a live deployment, self-host the fonts.

## Where each piece of the identity came from

Instagram still serves a login wall on this profile ("Restricted profile"), so
nothing was read from the grid, captions, story highlights or product pages. The
identity below comes from the frames the owner sent (the shelf and foreground
frame, the boutique interior, the open gift box) plus the public bio that is
visible logged out.

| Element | Taken from | Where it was seen |
|---|---|---|
| Deep green (page base) | the brand's box green | the shelf and foreground frames: green boxes on the shelf and in front |
| Gold (rules, marks, buttons) | the gold B1 mark and the ornate musk bottles | all three frames |
| Cream / paper (page ground) | the cream packaging and warm shop light | the boutique interior |
| Burgundy (one accent only) | the velvet inside the gift box | the open gift box |
| Script wordmark "B.One" + letterspaced PARFUMS | their lockup: script B1 over "B.ONE PARFUMS" | the gift-box lid, and every carton in the new photographs |
| "So unique, so mine" | printed on their packaging | the gift-box lid |
| Hero headline | the bio line, word for word | Instagram bio (public) |
| "224 ألف متابعة" | follower count | Instagram profile (public) |
| "التوصيل لجميع المدن" | the bio | Instagram bio (public) |
| Phone 06 74 64 88 49 and @b.oneparfums | the bio | Instagram bio (public) |
| The free musk bottle with every perfume | the owner, in conversation | not published in the posts |
| Gift box: three perfumes plus the musk bottle, burgundy velvet, gold signature on the lid | the open box in the frame | the open gift box |
| Boutique: green velvet chairs, warm wood counter, lit B.ONE sign, shelves of green boxes | the boutique interior | the boutique interior |
| Boxes in four colours (burgundy, pink, blue, green) | the table in the boutique | the boutique interior |
| The pink carton and the rose-and-silk setting | the second of the new photographs | `hero-2.jpg` |
| Arabic MSA, RTL | the language of their own bio and packaging | bio and the packaging |

### Drawn, not taken from them

- The wordmark. Their real logo is hand-drawn script; reproducing it badly would
  have looked careless, so the name is set in a clean script face (Great Vibes)
  over letterspaced "PARFUMS". Their actual mark appears only inside the photos.
- The star lattice and the gold rules, the number marks on the why-us tiles, and
  all layout, spacing and section order.
- Every line of copy that is not quoted above: the section texts were written
  from what the photos show, not copied from their captions.

## The photos

### The three photographs on the page

The owner made these three frames for the page and they replace everything that
was there before. Each is 1408×1760, 4:5, sharp, and has all three products in
it — the carton, its glass bottle, and the small gold-capped musk bottle with its
cord and tassel — so the gift offer reads in every frame.

| File | What it shows | Slide accent |
|---|---|---|
| `hero-1.jpg` | the green and the pink cartons with their two bottles, and two musk bottles in front, on pale marble with greenery and a warm lamp | green |
| `hero-2.jpg` | the pink carton and its bottle with the musk bottle on pink silk, roses behind | berry |
| `hero-3.jpg` | the green cartons and bottle with the musk bottle on green velvet, warm bokeh behind | deep green |

Nothing on the page is a generated image, a cut-out, or a crop of a video frame.
Every product image is a photograph of the real product.

### The hero slider

- One frame at a time in a 4:5 frame, the same ratio as the photographs, so
  `object-fit:cover` crops nothing and no product is ever cut off. Checked at the
  real slot sizes: 480 px on desktop, full width on a phone.
- Autoplay every 4.8 s, with a 0.9 s crossfade. The incoming frame drifts from
  1.05 to 1 over 5.4 s so the change reads as a slow push-in, not a slide.
- Dots under the frame. On desktop, previous/next arrows fade in on hover or
  keyboard focus and are hidden on touch screens, where swipe is the gesture.
- Pause on hover, on keyboard focus, and while the tab is hidden. With
  `prefers-reduced-motion: reduce` the drift and the autoplay are off and the
  crossfade slows down.
- Right-to-left: the next slide advances leftwards, the arrows swap sides, and
  the first dot sits on the right. The photographs are never mirrored or
  recoloured.
- Each frame carries one accent, taken from the carton in that frame (green,
  berry, deep green). It is used on the active dot and on a 2 px line along the
  bottom edge of the frame, nothing else. It survived a review at real size: it
  reads as a deliberate detail and does not compete with the photo.
- On a phone the slider comes first, full width under the header, then the
  eyebrow, the headline, both buttons and the three proof points, then the rest
  of the page. That order was the brand owner's call: the photograph leads, and
  the order buttons sit below it.

### Retired

The earlier version of this page used composites: their products were cut out of
a soft video frame, placed into generated studio scenes, and cropped to fit the
layout. They were never sharp enough at page size. All of it is out of the build:
the composite frames, the cut-outs, the generated scenes, the generated mockups,
and the pipeline that made them. Nothing on the page can now be mistaken for a
product photograph it is not.

### The one cropped photograph

`assets/lid.jpg` is the gift-box lid, cut from the frame of the open gift box: the
gold B1 script, "B.ONE PARFUMS" and "So unique, so mine" legible over the
burgundy velvet. It is kept because it is the only place the gift box itself
appears on the page. It is a crop of their own photograph, not a retouch.

### One correction to the brief

In the frames the musk bottle carries a gold cord and tassel, not a red thread,
and the juice inside is red. The page therefore says "gold cap and tassel" and
claims nothing about a red thread.

## Not on the page, because it is not known

No prices, no product names, no sizes or millilitres, no scent notes or
ingredients, no authenticity or guarantee claims, no address or opening hours,
no delivery times or costs, no return policy, no founding year or awards.

The only claims on the page are the ones the brand publishes itself (the bio
line, delivery to all cities, the phone number, the follower count) plus the
free-musk offer the owner confirmed.

## Before this goes to the brand

1. **Product names, sizes and prices**, and the scent notes for each one. There
   is no product strip on the page yet, and that is deliberate: without names or
   prices a strip would have meant inventing them. The page describes the
   packaging, not the perfume, because that is what the photos show.
2. A vector version of the script B1 mark, so the wordmark can be theirs.
3. Whether the free musk bottle applies to every perfume or only to the gift box,
   and whether it is mentioned in their captions, so the offer can be stated
   exactly.
4. Delivery terms: which cities, how long, what it costs, cash on delivery or not.
5. More frames in the same quality as the three on the page — a bottle on its
   own, the open gift box, the boutique — if the brand wants the slider to grow.

## Editing

- Colours, fonts and the content width are tokens at the top of `styles.css`
  (`--green`, `--gold`, `--berry`, `--cream`, `--display`, `--body`, `--script`).
- All copy is in `index.html`, one section per block, in the order it appears.
- The WhatsApp number lives in `script.js` (`PHONE`) and in the `tel:` and `wa.me`
  links in `index.html`. Each WhatsApp button carries a `data-wa-topic` so the
  message arrives with the right subject line.
- The hero slider is `.hero-art` / `.hero-slider` in `index.html` and
  `styles.css`. To add a photograph: copy the `<figure class="slide">` block,
  point it at the new file, give it a `data-accent` (`green`, `rose`, `deep`),
  and add one `<button class="dot">` to `.slider-dots`. To change the speed, edit
  `DELAY` in `script.js` (milliseconds).
- Breakpoints: 960 px and 600 px.
- Adding `?static=1` to the URL turns off autoplay and the reveal animations, and
  `?slide=2` opens on a given frame; that is how the screenshots were taken.
