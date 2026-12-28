# Third-party notices

Everything in this repo is mtblck's own, except the website's browser reset and fonts (below). The code is covered by `LICENSE` (MIT), except `brand/` (the Reelwright name and logos: see `brand/LICENSE` and `brand/TRADEMARKS.md`). MIT also covers the sound effects in `skills/reelwright/assets/sfx/` (synthesised by `scripts/make-sfx.sh`) and the music beds `scripts/music.mjs` writes. Both are also dedicated to the public domain (CC0), so videos made with them need no credit.

Downloaded at setup, not included here:

| What | Where from | License |
|---|---|---|
| Remotion 4 (video rendering) | npm | Remotion License: free for individuals and companies of up to 3 people, otherwise a company licence ([remotion.dev/license](https://www.remotion.dev/license)) |
| React | npm | MIT |
| kokoro-onnx (voice) | PyPI | MIT |
| Kokoro-82M model and voices, ONNX export | GitHub release of thewh1teagle/kokoro-onnx | Apache-2.0 |
| onnxruntime, soundfile | PyPI | MIT, BSD-3-Clause |
| The brand's fonts | Google Fonts | Per font, all free to use in videos (SIL OFL or Apache-2.0) |

`examples/inlay/brand/` is a copy of Inlay's brand files from mtblck/inlaytrace (MIT). `examples/inlay/media/app-phone.mp4` is a capture of the Inlay app.

Ideas, not code, came from aakashmehra/superbrag (reveals timed to the spoken word, a stills sheet before the full render, loudness to -14 LUFS). Nothing was copied from it; it has no licence.

## The website's browser reset

`site/src/reset.css` is Preflight from Tailwind CSS 4.3.5 (MIT, © Tailwind Labs, Inc.). Its full license is in
`site/public/reset-LICENSE.txt`.

## The website's fonts

In `site/public/fonts/`, each with its full license beside it:

- Caveat (SIL Open Font License 1.1, © 2014 The Caveat Project Authors)
- Familjen Grotesk (SIL Open Font License 1.1, © 2021 The Familjen Grotesk Project Authors)
- Inter (SIL Open Font License 1.1, © 2016 The Inter Project Authors)
