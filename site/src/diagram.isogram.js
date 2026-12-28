/* global ISOGRAM */
/* The hero diagram on /skills/reelwright/, for the isogram skill (github.com/mtblck/isogram, MIT).
   Rebuild after a change: python3 <isogram>/scripts/build.py src/diagram.isogram.js --out /tmp/rw
   and copy /tmp/rw/reelwright.isogram.js to public/. */
/* Reelwright, as a small machine: a repo cabinet, a story desk, a voice booth and a render press.
   A drawer slides out of the repo and its file travels to the desk; the desk's screen fills with scene
   lines; the script goes to the booth, where a waveform plays; then the press stamps out the three cuts
   (tall, square, wide), which stand on its tray and sink back at the end of the loop. */
/* Reelwright's own look: the vector look, recolored from its brand kit (Emulsion, Leader, Darkroom,
   Wash, with Tungsten as the one accent). On Leader (light), labels take Tungsten's text-safe tint,
   #a04400, since Tungsten itself is 2.9:1 there. accentHi stays #eaac86 in both themes, the tone the
   lit edges always had. public/reelwright.isogram.js carries the same change. */
ISOGRAM.addLook('reel', {
  ...ISOGRAM.LOOKS.vector, label: 'Reelwright',
  font: '"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif',
  default: 'dark',
  themes: {
    dark: { glow: false, bg: '#0b1a19', panel: '#112322', line: '#1b2e2d', edge: '#2b3f3d', edgeHi: '#364e4d', detail: '#22403e',
      recess: '#0a1716', glass: '#071110', ink: '#96b3af', inkHi: '#f6f2ea', wire: '#2b4a48', term: '#3b5e5b', shadow: '#000000', shadowA: 0.35,
      face: { lo: ['#1a3533', '#142b29', '#0f2321'], mid: ['#24443f', '#1b3734', '#142c2a'], hi: ['#2f5a55', '#234641', '#1a3834'] },
      accent: '#d9661f', accentHi: '#eaac86', glassOn: 0.25, halo: 0.22, rim: '#457570' },
    light: { glow: false, bg: '#f6f2ea', panel: '#ece7dc', line: '#e0dbd0', edge: '#cfc9bd', edgeHi: '#bdb6a8', detail: '#bcd2cd',
      recess: '#c3d6d2', glass: '#0f4c4a', ink: '#5e625a', inkHi: '#0f4c4a', wire: '#b5ccc8', term: '#9fbcb7', shadow: '#0b1a19', shadowA: 0.14,
      face: { lo: ['#dde8e5', '#cddcd8', '#bdd0cc'], mid: ['#fbf9f4', '#e9e3d7', '#d8d0c2'], hi: ['#ffffff', '#eef3f1', '#d9e6e3'] },
      accent: '#a04400', accentHi: '#eaac86', glassOn: 0.22, halo: 0.18, rim: '#ffffff' },
  },
});

ISOGRAM.define({
  id: 'reelwright',
  title: 'From repo to reel',
  aria: 'Isometric diagram of Reelwright as a machine: a drawer slides out of a repo cabinet, a desk screen fills with the scenes of a story, a voice booth plays a waveform, and a press stamps out three video frames, tall, square and wide.',
  duration: 12000,
  still: 10300,
  look: 'reel',
  aspect: 4 / 3,
  margin: 0.05,
  beats: [
    { at: 0,    id: 'repo',   caption: 'It reads your repo',            show: 1500 },
    { at: 2300, id: 'story',  caption: 'Claude writes the story',       show: 3900 },
    { at: 4600, id: 'voice',  caption: 'Voiced, scored and synced',     show: 6300 },
    { at: 7400, id: 'render', caption: 'Rendered in three cuts',        show: 10300 },
  ],
  draw(g, k) {
    const t = k.t;
    // ---- model ----
    const SCENES = 6, WORDS = 54, CUTS = [['9:16', 30, 54], ['1:1', 46, 46], ['16:9', 72, 40]];
    const tStory = k.at('story'), tVoice = k.at('voice'), tRender = k.at('render');
    const end = k.ramp(11200, 11900);                                   // everything settles back for the loop seam
    const drawer = k.ramp(250, 900, k.easeInOut) * (1 - k.ramp(2300, 2900, k.easeInOut));
    const toDesk = k.ramp(1100, 2200, k.easeInOut);
    const lines = Math.floor(SCENES * k.ramp(tStory + 300, tStory + 2000)) * (1 - end);
    const deskLit = k.env(tStory, tStory + 2200, 250, 400);
    const toBooth = k.ramp(tVoice, tVoice + 900, k.easeInOut);
    const voice = k.env(tVoice + 800, tVoice + 2600, 200, 400);
    const spoken = Math.round(WORDS * k.ramp(tVoice + 800, tVoice + 2600));
    const toPress = k.ramp(tRender - 300, tRender + 600, k.easeInOut);
    const press = k.env(tRender + 500, tRender + 2700, 200, 500);
    const rise = i => k.ramp(tRender + 700 + i * 550, tRender + 1300 + i * 550, k.easeInOut) * (1 - end);
    const madeCuts = CUTS.filter((_, i) => rise(i) >= 1).length;

    // ---- base ----
    const P = g.plate(0, 0, 0, 300, 250, 8);
    P.front.text(14, 5.5, 'REELWRIGHT', { size: 5, op: 0.7 });
    const F = 8;

    // ---- repo cabinet (back corner) ----
    const cab = g.box(16, 16, F, 56, 46, 74, { r: 4, tone: 'mid', shadow: true });
    cab.side.slits(6, 40, 4, 8, 66, true, { op: 0.5 });
    [0, 1, 2].forEach(i => {
      cab.front.rect(5, 6 + i * 22, 46, 18, { r: 2 });
      cab.front.rect(19, 12 + i * 22, 18, 3, { r: 1.5, role: 'recess' });
    });
    cab.side.text(23, 70, 'REPO', { size: 6, align: 'center' });
    if (drawer > 0.01) {                                                // the top drawer extrudes out of its slot
      const dd = 4 + 24 * drawer;
      const dr = g.box(21, 62, F + 50, 46, dd, 18, { r: 2, tone: 'hi', lit: k.env(300, 2200, 200, 300) * 0.8 });
      dr.top.rect(4, 2, 38, Math.max(1, dd - 4), { r: 1, role: 'recess' });
      dr.front.rect(14, 6, 18, 3, { r: 1.5, role: 'recess' });
    }

    // ---- story desk (back right) ----
    const desk = g.box(112, 16, F, 92, 52, 28, { r: 4, tone: 'mid', shadow: true });
    desk.front.slits(6, 86, 5, 16, 24, true, { op: 0.45 });
    desk.side.screws(5, 1.4);
    const mon = g.box(126, 22, F + 28, 64, 12, 44, { r: 3, tone: 'hi' });
    mon.front.recess(4, 4, 56, 34, { r: 2 }).glass(6, 6, 52, 30, { r: 2, lit: deskLit * 0.85 });
    for (let i = 0; i < SCENES; i++) {
      if (i < lines) mon.front.line(10, 11 + i * 4.4, 10 + [34, 24, 40, 28, 36, 20][i], 11 + i * 4.4, { role: 'ink', lit: deskLit, w: 1.6 });
    }
    mon.front.led(56, 41, 1.6, deskLit);
    g.box(132, 42, F + 28, 52, 20, 4, { r: 2, tone: 'lo' }).top.slits(4, 48, 4, 4, 16, true, { op: 0.6 });   // keyboard

    // ---- voice booth (right) ----
    const booth = g.cyl(258, 70, F, 20, 54, { tone: 'mid', shadow: true });
    booth.ring(13, { role: 'detail' });
    g.cyl(258, 70, F + 54, 9, 10, { tone: 'hi', lit: voice });          // the mic head lights while it speaks
    g.bloom([258, 70, F + 62], 26, voice);
    g.wire([[268, 88, F + 1], [268, 128, F + 1]], { lit: voice * 0.8 });   // booth to meter, plugged into the meter's back
    // A low meter in front of the booth shows the waveform; it stays short so the booth's base stays in view.
    const meter = g.box(236, 128, F, 52, 14, 16, { r: 3, tone: 'mid', shadow: true });
    meter.front.recess(4, 3, 44, 10, { r: 2 });
    for (let i = 0; i < 9; i++) {
      const h = 1.5 + 6.5 * voice * (0.45 + 0.55 * Math.abs(Math.sin(t / 110 + i * 1.7)));
      meter.front.rect(7 + i * 4.6, 12 - h, 2.6, h, { r: 1, role: 'led', lit: voice });
    }

    // ---- pipes and packets: repo → desk → booth → meter → press ----
    // Each pipe leaves a face you can see and plugs into a face you can see, running on the floor
    // in front of both, so nothing is drawn across a machine.
    const w1 = g.wire([[56, 62, F + 1], [56, 76, F + 1], [132, 76, F + 1], [132, 68, F + 1]], { lit: k.env(1100, 2300, 150, 300) * 0.8 });
    g.packet(w1, toDesk, { lit: k.env(1100, 2300, 100, 200) });
    const w2 = g.wire([[188, 68, F + 1], [188, 98, F + 1], [252, 98, F + 1], [252, 89, F + 1]], { lit: k.env(tVoice, tVoice + 1000, 150, 300) * 0.8 });
    g.packet(w2, toBooth, { lit: k.env(tVoice, tVoice + 1000, 100, 200) });
    const w3 = g.wire([[250, 142, F + 1], [250, 154, F + 1], [150, 154, F + 1]], { lit: k.env(tRender - 300, tRender + 700, 150, 300) * 0.8 });
    g.packet(w3, toPress, { lit: k.env(tRender - 300, tRender + 700, 100, 200) });

    // ---- render press (front) and the tray the cuts stand on ----
    const pr = g.box(70, 120, F, 80, 46, 30, { r: 4, tone: 'mid', shadow: true });
    pr.side.slits(6, 40, 4, 8, 24, true, { op: 0.5 });
    pr.front.recess(6, 6, 40, 16, { r: 2 }).glass(8, 8, 36, 12, { r: 2, lit: press * 0.9 });
    pr.front.text(26, 17.5, madeCuts ? madeCuts + ' / 3' : 'RENDER', { size: 6, align: 'center', lit: press, role: 'engrave' });
    pr.front.led(66, 14, 1.8, press).slits(54, 76, 4, 20, 26, true, { op: 0.5 });
    const tray = g.box(18, 192, F, 198, 30, 5, { r: 3, tone: 'lo' });
    const tz = F + 5;
    let x = 30;
    CUTS.forEach(([, w]) => { tray.top.recess(x - 18 + 0, 12, w, 5, { r: 1.5 }); x += w + 12; });
    x = 30;
    CUTS.forEach(([, w, h], i) => {
      const u = rise(i);
      if (u > 0.01) {
        g.box(x - 3, 202, tz, w + 6, 10, 3, { r: 1.5, tone: 'mid' });                 // its stand
        const fr = g.box(x, 206, tz + 3, w, 3, h * u, { r: 1.5, tone: 'hi', lit: i === 1 ? k.env(tRender + 1500, 11400, 300, 500) : 0 });
        if (u > 0.9) fr.front.recess(3, 3, w - 6, h - 6, { r: 1 });
      }
      x += w + 12;
    });

    // ---- readout from the model ----
    g.readout(t < tStory ? 'reading readme · brand.json'
      : t < tVoice ? 'scenes · ' + Math.round(lines) + ' / ' + SCENES
      : t < tRender ? 'voiced · ' + spoken + ' / ' + WORDS + ' words'
      : 'cuts · ' + madeCuts + ' / 3 · 1080p');
  },
});
