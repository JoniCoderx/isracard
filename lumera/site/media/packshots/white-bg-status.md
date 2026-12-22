# Worn photos on clean white (22 Dec 2026)
**Replaced by light-bg-status.md: the owner no longer wants pure white.**
The owner wants every worn photo on a clean white background. Made free of charge with white_bg.py for all twelve worn photos:
<piece>/<name>-whitebg-{2048 or 1254}.png (full size) and -whitebg-{640,900,1254}.webp. Use these; originals are untouched.
mattes/<name>.png is the cut-out of each photo (BiRefNet-portrait). The same matte fits every metal colour of the same
photo: python3 -I white_bg.py <coloured photo> mattes/<name>.png <out.png>. BLUSH and ICON exist only at 1254.
