# SILAVU catalogue packshots: the fixed recipe

Proven on VOW (22 Dec 2026, Atlas Cloud, Seedream 5.0 Pro Edit, $0.0744 per image).
Run every piece through this exact recipe, with nothing changed except the two marked fields.

## 1. Inputs (always these two images, in this order)

1. **Image 1: the piece.** Its best existing product photo (front or three-quarter, sharp, the whole piece visible).
2. **Image 2: the photography reference.** Always the same one file, so every piece is shot "the same way".
   (Atlas Asset Library: style-ref.png.) Never a different reference per piece.

## 2. Settings (never change)

- Model: `bytedance/seedream-v5.0-pro/edit`
- size: `2048*2048`
- one image per run

## 3. Prompt (change only {PIECE} and {METAL})

```
Image 1 is the product: keep this exact {PIECE} physically identical: every stone, its size and position,
every prong and setting, the band width, every opening and the spacing between all parts. Do not redesign,
add, remove, thicken or simplify anything. Metal: polished 18K {METAL}.
Image 2 is ONLY the photography reference: copy its camera angle (three-quarter view, slightly from above),
the pose (standing upright, slightly tilted), the small size in the frame with generous empty space around it,
the seamless flat light grey background with no gradient streaks and no horizon line, the soft even studio light,
and the soft short shadow falling to the lower left. Do not copy the jewel from image 2.
Result: one photorealistic luxury catalogue packshot of the piece from image 1, ultra sharp stones,
crisp metal reflections, no text, no props, no hands.
```

- {PIECE}: plain words, e.g. `oval diamond solitaire ring`, `pear diamond toi-et-moi ring`.
- {METAL}: `white gold` | `yellow gold` | `rose gold`.

## 4. The other two metals

Never generate a second metal from the original photo (the shape would drift between colours).
Take the approved white-gold result as image 1 and run once per colour with this prompt only:

```
Keep this image exactly as it is: same piece, same shape, same stones, same angle, same size in the frame,
same background, same light and same shadow. Change only the colour of the metal to polished 18K {METAL}.
The diamonds stay colourless.
```

## 5. Framing, made identical by code (free, no AI)

AI cannot place every piece at exactly the same size. After generation, a local script:
finds the piece on the grey, scales it so it fills 40% of the frame height, centres it, repaints the
background to exactly #f2f2f2 and exports 640/900/1254 webp. Same output size and position for every piece.

## 6. Check before anything goes on the site (every image)

- Same number of stones and prongs as the original photo.
- Band width and stone-to-band proportion match the original.
- Openings and gaps in the same places.
- Knot pieces (ICON, MOMENT, SOUL, AURA): the knot must be identical to the original; if the knot changes
  in any way the image is rejected (the knot is never redrawn).

A rejected image is not regenerated without the owner's approval of that specific spend.
