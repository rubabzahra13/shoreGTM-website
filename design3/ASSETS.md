# Design 3: video and pictures

## The background video

`public/media/sea.mp4` (24 seconds, about 8 MB, no sound) and its still `sea-poster.jpg`.
Only these two files in `public/media/` go into git. Raw recordings stay on your machine.

To cut a new one from a recording, giving the start and end of the clean part in seconds:

```bash
cd design3
/usr/bin/python3 scripts/make-sea-video.py public/media/<recording> 8 33.5
```

The script drops the sound, cross-fades the end into the start so the loop has no jump, and writes
both files at about 8 MB (add a fourth number for another size). It needs the system's GStreamer
with Python bindings, and NumPy.

A recording of a recording loses sharpness. If you have the original camera file, use that.

## Optional: realistic compass

The compass is drawn in code. For a photographic one, generate these two and save them in
`public/images/`.

**`compass-dial.png`**

```
Photorealistic studio photograph of a fine maritime compass seen from exactly straight above, perfectly circular and centred, with NO needle, NO centre cap and NO letters or numbers. Slim brushed silver bezel, matte warm-white dial, an engraved eight-point star in muted teal (#136b6b) and soft mint (#6db7ae), fine navy (#0d2b45) tick marks. Real metal and glass, soft even light, no reflections across the face, no brass or gold. The compass fills the frame on a plain white background. Square, 2048 x 2048.
```

**`compass-needle.png`**

```
Photorealistic studio photograph of a single slim compass needle seen from exactly straight above, perfectly vertical and centred, pointed at both ends. Upper half coral (#e86b4f) enamel, lower half brushed silver, with a small polished silver cap exactly in the middle. Soft even light, no shadow. Plain flat white background, nothing else. Square, 2048 x 2048.
```
