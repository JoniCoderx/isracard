# DUET set: state after checking the Atlas history (22 Dec 2026)
White gold:
- 3/4 upright: done, 8d08c13216d84ad69e312bbd492410ee, framed in duet/duet-wg-34-*
- top view: done, passes the recipe check, 48632860879a46ad80e43c222204bc7a, framed in duet/duet-wg-top-*
- worn on model, first try: REJECTED, ec24700fd879449ebb3431caacc93802 (a diamond joined to nothing)
- worn on model, second try: REJECTED, 6448fd84892444b6a994926a45e9dfa4 (ring wider than the finger)
- worn on model: done, 61270edc521b49cda846352010b93fbc (fit-only edit of the second try), then worn_neutral.py took a
  warm tint off the band; in duet/duet-wg-worn-*
- macro: done, passes the recipe check, 8665cf8a78bf4d47a2485fb1057fe879, in duet/duet-wg-macro-* (macro.py, not frame.py)
- side profile: done, passes the recipe check, d5052488ecd24fcf9291277bf80899f1, framed in duet/duet-wg-side-*

The owner rejected the hand-in-hair model style (22 Dec 2026): the worn photo is to be remade in the bold style, see
vow-status.md. Quoted: 29377ec5-65bc-4d55-9a4d-8ab5aa317f34 (the VOW model photo with DUET on it); check
atlas_list_predictions and the owner's answer before running it.

White gold: all five views exist, worn to be remade. duet/original/ holds the untouched 2048x2048 files exactly as Atlas delivered them (never resize
or re-encode these), plus duet-wg-worn-neutral.png, the worn photo with the warm tint taken off the band, lossless.

Rose / yellow: STOPPED by the owner in this session (22 Dec 2026); they are made in another session. The three open rose
quotes were cancelled. Already there: the 3/4 view in both colours (AI rose e8e19b428f8c469793d9e95e391ce61d).
How it was done: one AI rose image per view (packshot-recipe.md section 4, from duet/duet-wg-<view>-2048.jpg), then
metal_colors.py puts both golds on the white photo itself, so yellow costs nothing and all colours line up.
Views left: top, macro, side, worn.
Check atlas_list_predictions before running anything. Nothing goes on the site until the owner says so.

Refs in the Atlas Asset Library: style asset_237ce851fd22221a391cf19529cc22cb,
worn asset_994a81f31c68359560ca47e101a7e503, top asset_6028e130669a0f09ee447ae242b2214e,
macro asset_bc9111ce1cceab5e40c608ce9c8d89a2, side asset_bb753a0b394ff9f8b683a78577696d7c

## Prompts (bytedance/seedream-v5.0-pro/edit, 2048*2048)
Product photos: https://jonicoderx.github.io/isracard/p73/duet/01-1254.webp and 04-1254.webp

Macro (images: 04, 01, macro ref):
> Images 1 and 2 are the product, the only ring allowed in the picture: an open toi-et-moi ring in polished 18K white gold, a very thin round wire band, each open end holding one pear-shaped diamond in a three-claw setting, the two pears facing each other tip to tip, slightly offset, with a small gap between them. Keep both stones, their cut, every claw and the band exactly identical; add no stones. Image 3 is only the framing reference, do not copy its ring. Photograph: an extreme macro close-up for a luxury catalogue, square. The two pear diamonds and their claws fill most of the frame on a gentle diagonal, the thin band running out of the frame on both sides. Seamless light grey background, soft even studio light, razor-sharp facets with true brilliance and fire, clean polished white gold with crisp reflections, realistic depth of field falling off gently at the band. Photorealistic, ultra sharp, no text, no props.

Side (images: 01, 04, side ref):
> Images 1 and 2 are the product, the only ring allowed in the picture: an open toi-et-moi ring in polished 18K white gold, a very thin round wire band, open at the front, each open end holding one pear-shaped diamond in a three-claw setting, the two pears facing each other tip to tip with a small gap. Keep every stone, claw and the band width exactly identical. Image 3 is only the camera reference, do not copy its ring. Photograph: luxury catalogue packshot, square. The ring stands upright and is seen in pure side profile: the thin band appears as a clean circle, the diamonds at the top seen from the side so their height and claws read clearly. The ring is small in the frame, centred, with generous empty space. Seamless flat light grey background (#f2f2f2), soft even studio light, crisp reflections on the white gold, a soft short shadow beneath. Photorealistic, ultra sharp, no text, no props.

Worn, corrected (images: 01, 02 which is the correct worn photo, worn ref):
> Image 1 is the product, the only ring allowed in the picture: an open toi-et-moi ring in polished 18K white gold, a very thin round wire band whose two open ends each hold one pear-shaped diamond in a three-claw setting. Image 2 shows exactly how this ring sits on a finger: copy that construction and scale. The two diamonds lie side by side ACROSS the finger, in line with the band, tip to tip with a small gap, slightly offset. The rounded end of each diamond is joined directly to its own end of the band, and the band continues from there around the finger on both sides. No diamond floats, no diamond points along the length of the finger, and no band passes behind or between the diamonds. Each diamond is about 6 mm long. Image 3 is only the mood and pose reference, do not copy its ring. Photograph: a luxury fine-jewellery campaign image, square. A graceful adult woman seen from behind and slightly to the side, long glossy dark hair, wearing a simple black top; one elegant hand raised, fingers gently gathering her hair at the nape of her neck, the back of the hand facing the camera, the ring on her ring finger with both diamonds clearly visible and in sharp focus. Face not visible. Natural, flawless but real skin with fine texture, slim refined fingers, short almond nails with a sheer nude manicure, anatomically perfect hand with exactly five fingers. Clean seamless light grey studio backdrop, soft diffused key light from the upper left, gentle fill, subtle sparkle in the diamonds, 100mm lens, shallow depth of field with the ring as the sharpest point. Photorealistic, high-end, no text, no other jewellery.
