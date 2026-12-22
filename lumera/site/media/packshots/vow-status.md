# VOW set, white gold (22 Dec 2026)
vow/original/ holds the untouched 2048x2048 files exactly as Atlas delivered them (never resize or re-encode these).
vow/ holds the framed versions and web sizes (frame.py; macro.py for the macro; the worn photo is only resized).
- 3/4 upright: done, e90a6acaff124edb9858d7a106b2ccc5
- top view: done, 444fc58b073b47d7957152afd51cbf79
- macro: done, 39d59c6b933f4bbdb91a12b7f5919ff6
- side profile: done, d8f11be84dbc4e50b40ceef202e8e107. No side photo of VOW exists, so the height of the stone and the
  setting under it are the model's guess: check them against the real ring.
- worn, hand in hair: REJECTED by the owner (style), dc8aaa80b7af4a5e84bbdb4ca7879073
- worn, bold (hand on hip, black patent trousers, white background): the owner's chosen style for every ring.
  First try ecf71ea997d04069ab2f9817e40b22a7 (original/vow-wg-worn-bold.jpg): great picture, but the ring is on the middle
  finger and the band lies over the next finger. Fix = an edit that only moves the ring; quoted, check
  atlas_list_predictions and the owner's answer before running it.

What worked: the piece's own site photo as image 2 for each view, with "ignore its yellow colour" in the prompt, and
for the worn photo "exactly the size of the ring finger, no gap, not over the neighbouring fingers".
Rose / yellow are made in another session. Nothing goes on the site until the owner says so.
