/*
 * Hand-written fixes on top of the generated homepage CSS (styles.ts).
 *
 * #one-app photos on screens wider than 16:10. Each photo's width is in vw but
 * its position is a % of the section, which is one viewport tall. On a wide,
 * short window (e.g. 1778×880, about 2:1) the photos grow taller than the
 * layout allows: the mural slides under the headline, the photos at the bottom
 * run out of the section and are cut off, and the rail photo crowds the edge.
 * Here each width is also capped in vh, at the value that is identical at
 * exactly 16:10 (vh = vw × 1.6), so 1440×900 and anything narrower render
 * exactly as the design; only wider screens get smaller photos.
 */
const S = (px: number) => `calc(${px}px * var(--s, 1))`;
const w = (min: number, vw: number, max: number) =>
  `width: clamp(${S(min)}, min(${vw}vw, ${+(vw * 1.6).toFixed(2)}vh), ${S(max)}) !important;`;

/*
 * #pillars photos keep one size while the panels open and close. In the design
 * each photo is `inset: 0` + `background-size: cover`, so while flex-grow
 * animates for .85s every photo changes size on every frame and the browser
 * has to repaint three large, filtered, scaled images 60 times a second. On a
 * big retina screen Chrome falls behind, and the parts it has not repainted
 * show the section underneath (#virtual-cards) for a few frames: the
 * "glitching" the user recorded. Here each photo is always as large as an open
 * panel, centred in its panel, and the panel's `overflow: hidden` crops it, so
 * an animating panel only moves and clips a photo that is already painted.
 * The shading gradient over each photo gets the same treatment (anchored left,
 * where the design's gradient is darkest) and its own layer, so it is not
 * repainted together with the photo either; each panel is its own layer too.
 * Chrome trace at 1440×900 over three switches: raster 833ms in the design,
 * about 85ms here. The open panel looks exactly as before; a closed strip
 * shows the middle of the open-size photo and the left edge of the shading.
 *   Desktop: open width = (row − 2 gaps) × 6.2 / (6.2 + 1 + 1), read from the
 *   row through container query units. Mobile (column): open height is the
 *   design's min(76vh, 620px).
 *
 * Second round, measured in a real (GPU) Chrome at devicePixelRatio 2 by
 * recording every compositor frame while hovering the panels' bottom corners
 * and switching panels: the design's photo animations still caused 8–9 broken
 * frames per run (a panel blank light grey for a frame, a photo missing for
 * 1–2 frames, a tile seam across a photo, letters of the big word missing).
 * Each photo layer is huge, and Chrome re-rasters it whenever its scale
 * animation (scale 1.12 → 1) starts or ends and while its `filter` animates,
 * showing the unfinished tiles. So the photo layer never changes now:
 *   - no zoom: the photo stays at scale 1 (the design eased it from 1.12);
 *   - brightness is a black layer over the photo whose opacity animates (done
 *     by the compositor, no raster). black at opacity 1 − b is exactly
 *     brightness(b): .62 closed, .78 hovered, .92 open, as in the design; the
 *     design's saturate(.85) on closed panels is dropped;
 *   - the hover highlight follows data-hot, which initPillars sets from the
 *     panel boxes, instead of :hover, which flickered on the rounded corners;
 *   - the words and texts that fade in are layers of their own for good, so
 *     they are not re-layered (and briefly lost) as their animation starts.
 * Result over the same test: 0 broken frames. Removing the panel layers
 * (will-change on .px-panel) instead let the beige background drop out for
 * ~27 frames, so those stay.
 */
const pillars = `
  @media (min-width: 761px) {
    .spay-web .px-row { container-type: inline-size; }
    .spay-web .px-panel { --pw: calc((100cqw - ${S(20)}) * 6.2 / 8.2); will-change: transform; }
    .spay-web .px-img { inset: 0 auto; left: calc(50% - var(--pw) / 2); width: var(--pw); }
    .spay-web .px-shade { inset: 0 auto 0 0; width: var(--pw); will-change: transform; }
  }
  /*
   * Phones and tablets (the user's report: the photos were not seen whole).
   * The photos are 3:2; an open panel on a phone is about 366×620 and on a
   * portrait tablet 569×940, so \`cover\` showed only the middle 40% of each.
   *   - phones: the photo is the panel's full width at its natural 3:2 shape,
   *     on the panel's bottom (behind the big word), its top edge fading into
   *     the panel's dark background, under the text;
   *   - tablets (761–1080px): the row is only as tall as an open panel's
   *     width / 1.25, the shape of an open panel on desktop, so about 80% of
   *     each photo shows, as there; it is centred in a full-screen section.
   */
  @media (max-width: 760px) {
    .spay-web .px-img {
      inset: auto 0 0 0; height: auto; aspect-ratio: 3 / 2;
      background-size: cover !important; background-position: center !important;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 32%);
      mask-image: linear-gradient(to bottom, transparent 0%, #000 32%);
    }
    .spay-web .px-panel { background: #0b1d1f; }
  }
  @media (min-width: 761px) and (max-width: 1080px) {
    .spay-web .px-row { height: clamp(${S(420)}, calc((100vw - ${S(68)}) * 6.2 / 8.2 / 1.25), 86vh) !important; }
    /* the shorter row sits in the middle of a full-screen section, as the other sections fill the screen */
    .spay-web #pillars { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; }
  }
  .spay-web .px-img,
  .spay-web .px-panel[data-open="1"] .px-img,
  .spay-web .px-panel:not([data-open="1"]):hover .px-img { transform: none; filter: none; transition: none; }
  .spay-web .px-img::after { content: ""; position: absolute; inset: 0; background: #000; opacity: .38; transition: opacity .9s ease; will-change: opacity; }
  .spay-web .px-panel[data-hot="1"]:not([data-open="1"]) .px-img::after { opacity: .22; }
  .spay-web .px-panel[data-open="1"] .px-img::after { opacity: .08; }
  .spay-web .px-l, .spay-web .px-info, .spay-web .px-label { will-change: transform, opacity; }
`;

/* Set by initVirtual while #pillars covers the screen (see there). */
const covered = `
  .spay-web #virtual-cards[data-covered="1"] [data-vc="stage"] * { visibility: hidden !important; }
`;

/*
 * #virtual-cards: the card animation is a video (initVirtual explains when it
 * plays): one recording of the original animation on a 1920×1000 desktop
 * (2400×1250 px), used on every screen, as the user asked.
 * The recording includes the stage's glass panel (4% / 5% in from the
 * edges), and the page draws that panel too, so only the inside of the
 * recorded panel is shown, inside the page's panel ([data-vc="win"], which
 * clips like the design's scene did):
 *   - the recorded panel's inside (x 4–96%, y 5–95% of the frame) is fitted
 *     into the window and its bottom sits on the window's bottom, so the
 *     phone runs into the panel's lower edge as in the design;
 *   - its top and side edges fade out over the page's panel, which is the
 *     same colour there, so a screen of another shape gets a soft margin
 *     above or beside it, never a seam;
 *   - portrait screens (tablets, phones): fitted whole the cards would be
 *     tiny, and either side of them is empty panel (they span 14–90% of the
 *     frame). There the frame is 129% of the window's width and centred on
 *     the cards (52%): only empty panel is cut, never a card. It sits in the
 *     middle of the tall panel instead of on its floor, with longer fades,
 *     and the phone's lower end fades out too.
 * Until the file plays the video's background is its first frame; with
 * reduced motion it is the last frame and nothing loads.
 */
const vcVideo = `
  .spay-web [data-vc="video"] {
    --vc-w: min(108.696cqw, 213.333cqh); /* inside 92% wide → window; 90% tall × 1.92 → window */
    position: absolute; left: 50%; bottom: calc(var(--vc-w) * -0.026042); transform: translateX(-50%);
    width: var(--vc-w); height: auto; aspect-ratio: 1920 / 1000; max-width: none;
    object-fit: cover; background: url("/assets/vc-anim-first.webp") center / cover no-repeat;
    --vc-fx: linear-gradient(to right, transparent 4%, #000 8%, #000 92%, transparent 96%);
    --vc-fy: linear-gradient(to bottom, transparent 5%, #000 11%);
    -webkit-mask-image: var(--vc-fx), var(--vc-fy); -webkit-mask-composite: source-in;
    mask-image: var(--vc-fx), var(--vc-fy); mask-composite: intersect;
  }
  @media (max-aspect-ratio: 5/4) {
    .spay-web [data-vc="video"] {
      --vc-w: min(129cqw, 213.333cqh);
      bottom: auto; top: 52%; transform: translate(-52%, -50%);
      --vc-fy: linear-gradient(to bottom, transparent 5%, #000 24%, #000 80%, transparent 96%);
    }
  }
  @media (prefers-reduced-motion: reduce) { .spay-web [data-vc="video"] { background-image: url("/assets/vc-anim-last.webp"); } }
`;

/*
 * #virtual-cards is shown on desktop only (the user's decision): at 1080px and
 * below — the site's tablet/phone breakpoint, where the side nav becomes the
 * bottom pill — the section is not rendered, and #pillars follows #app-card.
 * initVirtual and the snap skip the hidden section, so the video
 * and its poster are never downloaded there.
 */
const vcDesktopOnly = `
  @media (max-width: 1080px) {
    .spay-web #virtual-cards { display: none !important; }
  }
`;


/*
 * #plans is one screen tall on desktop and tablet, like the other sections
 * (the user's request; at design sizes it was about twice the screen's height).
 * The layout stays the design's: two columns, cards 1 and 3 on the left,
 * card 2 on the right set lower. Only sizes change: every font, padding and
 * gap is capped in vh as well as in the design's vw, so the title and both
 * left cards always fit the height.
 * At 900px and below (phones, portrait tablets) the design stacks the three
 * cards in one column, about twice the screen's height; there, as the user
 * chose, the section is one screen too and the cards sit in a row that is
 * swiped sideways, one card (and the edge of the next) at a time.
 * At 1080px and below the nav is a pill at the bottom of the screen, so the
 * section keeps room for it there.
 */
const plansFit = `
  @media (min-width: 901px) {
    .spay-web section#plans {
      height: 100vh !important; box-sizing: border-box !important;
      display: flex !important; flex-direction: column !important; justify-content: safe center !important;
      padding: clamp(${S(16)}, 3.5vh, ${S(80)}) 0 !important;
    }
    .spay-web section#plans > div:last-child { width: 100%; }
    .spay-web #plans [data-pl="title"] {
      font-size: clamp(${S(26)}, min(5vw, 4.4vh), ${S(84)}) !important;
      margin: 0 0 clamp(${S(12)}, 2.4vh, ${S(96)}) !important;
    }
    .spay-web #plans [data-pl="grid"] { row-gap: clamp(${S(10)}, min(2vw, 1.8vh), ${S(32)}) !important; }
    /* cards 1 and 3 (the left column) are the same height: two equal rows, both stretched */
    .spay-web #plans [data-pl="grid"] { grid-template-rows: repeat(2, minmax(0, 1fr)) !important; }
    .spay-web #plans [data-pl="card"]:not([style*="span 2"]) { align-self: stretch !important; }
    .spay-web #plans [data-pl="card"] {
      padding: clamp(${S(14)}, min(4.6vw, 2.2vh), ${S(76)}) clamp(${S(24)}, min(4.6vw, 6vh), ${S(76)}) !important;
    }
    .spay-web #plans [data-pl="card"][style*="span 2"] { margin-top: clamp(${S(40)}, min(14vw, 12vh), ${S(260)}) !important; }
    .spay-web #plans [data-pl="card"] > div:first-child { gap: clamp(${S(14)}, min(2.4vw, 3vh), ${S(40)}) !important; }
    .spay-web #plans [data-pl="card"] > div:first-child > span[aria-hidden] { font-size: clamp(${S(44)}, min(8.6vw, 6.6vh), ${S(150)}) !important; }
    .spay-web #plans [data-pl="card"] h3 { font-size: clamp(${S(22)}, min(3.7vw, 4vh), ${S(64)}) !important; }
    .spay-web #plans [data-pl="card"] > p { margin-top: clamp(${S(8)}, min(3vw, 1.4vh), ${S(48)}) !important; }
    .spay-web #plans [data-pl="card"] > p > span:first-child { font-size: clamp(${S(20)}, min(2.8vw, 3.2vh), ${S(46)}) !important; }
    .spay-web #plans [data-pl="card"] > p > span:last-child { font-size: clamp(${S(12)}, 1.6vh, ${S(15)}) !important; }
    .spay-web #plans [data-pl="card"] ul {
      margin-top: clamp(${S(8)}, 1.4vh, ${S(28)}) !important; gap: clamp(${S(3)}, 0.7vh, ${S(14)}) !important;
      font-size: clamp(${S(12)}, min(1.15vw, 1.6vh), ${S(19)}) !important; line-height: 1.4 !important;
    }
    .spay-web #plans [data-pl="card"] li svg { margin-top: 0.15em !important; }
  }
  @media (max-width: 900px) {
    .spay-web section#plans {
      height: 100vh !important; box-sizing: border-box !important;
      display: flex !important; flex-direction: column !important; justify-content: safe center !important;
      padding: clamp(${S(16)}, 3vh, ${S(48)}) 0 calc(clamp(${S(12)}, 2vh, ${S(32)}) + ${S(84)}) !important;
    }
    .spay-web section#plans > div:last-child { width: 100%; padding: 0 !important; }
    .spay-web #plans [data-pl="title"] { padding: 0 ${S(24)}; font-size: clamp(${S(28)}, min(8vw, 5vh), ${S(56)}) !important; margin: 0 0 clamp(${S(8)}, 2vh, ${S(32)}) !important; }
    .spay-web #plans [data-pl="grid"] {
      display: flex !important; align-items: stretch !important; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain;
      gap: ${S(14)} !important; scroll-padding: 0 ${S(24)}; scrollbar-width: none;
      /* a scrolling row clips its cards' shadows: room for them, given back by the margins */
      padding: ${S(24)} ${S(24)} ${S(70)}; margin: -${S(18)} 0 -${S(48)};
    }
    .spay-web #plans [data-pl="grid"]::-webkit-scrollbar { display: none; }
    .spay-web #plans [data-pl="dots"] { display: flex !important; margin-top: ${S(4)}; }
    .spay-web #plans [data-pl="card"] {
      flex: 0 0 min(82vw, ${S(440)}); scroll-snap-align: start;
      padding: clamp(${S(20)}, 3vh, ${S(40)}) ${S(24)} !important;
    }
    .spay-web #plans [data-pl="card"] > div:first-child > span[aria-hidden] { font-size: clamp(${S(48)}, min(16vw, 7.5vh), ${S(90)}) !important; }
    .spay-web #plans [data-pl="card"] h3 { font-size: clamp(${S(24)}, min(7.5vw, 3.8vh), ${S(40)}) !important; }
    .spay-web #plans [data-pl="card"] > p { margin-top: clamp(${S(10)}, 2vh, ${S(28)}) !important; }
    .spay-web #plans [data-pl="card"] > p > span:first-child { font-size: clamp(${S(22)}, min(7vw, 3.4vh), ${S(36)}) !important; }
    .spay-web #plans [data-pl="card"] ul { margin-top: clamp(${S(10)}, 2vh, ${S(24)}) !important; gap: clamp(${S(4)}, 1vh, ${S(12)}) !important; font-size: clamp(${S(13)}, 1.9vh, ${S(17)}) !important; line-height: 1.45 !important; }
  }
  @media (min-width: 901px) and (max-width: 1080px) {
    .spay-web section#plans { padding-top: clamp(${S(12)}, 2.4vh, ${S(40)}) !important; padding-bottom: calc(clamp(${S(12)}, 2vh, ${S(40)}) + ${S(84)}) !important; }
    .spay-web #plans [data-pl="title"] { font-size: clamp(${S(24)}, 4vh, ${S(60)}) !important; }
    .spay-web #plans [data-pl="card"] > div:first-child > span[aria-hidden] { font-size: clamp(${S(40)}, 5.8vh, ${S(90)}) !important; }
    .spay-web #plans [data-pl="card"] ul { gap: clamp(${S(2)}, 0.5vh, ${S(10)}) !important; font-size: clamp(${S(12)}, 1.5vh, ${S(16)}) !important; }
  }
`;

/*
 * #inside-app headings stay on one line on desktop (the user's request): on
 * large screens (about 1600px wide and up) the scaled font made "Your money
 * at a glance" wider than its text box and it wrapped. The text box is far
 * from the right edge, so the heading simply runs past the box.
 */
const iaOneLine = `
  @media (min-width: 1081px) { .spay-web .ia-h { white-space: nowrap; } }
`;

/*
 * #app-card ("Buy your subscriptions.") on phones: the phone was sized by the
 * screen's width only (82vw), so on most phones it ran past the bottom of the
 * screen and under the nav pill (the user's report). Its height is now also
 * capped by the space left under the heading: the stage starts the heading
 * at 72px, the phone at about 151px, and the pill takes the bottom ~100px.
 */
const appCardFit = `
  @media (max-width: 760px) {
    .spay-web section#app-card [data-pc="phone"] {
      height: min(calc(min(82vw, ${S(380)}) * 19.4 / 9), calc(100vh - ${S(256)})) !important;
      width: auto !important;
    }
  }
`;

/*
 * #one-app on phones fills the screen like the other sections (the user's
 * request); the design gave it a 640px minimum there, so on taller phones the
 * next section showed below it. The photos are placed in % of the section,
 * so they spread with it; the lower two are placed from the bottom instead,
 * so they end above the nav pill.
 */
const oneAppFull = `
  @media (max-width: 760px) {
    .spay-web #one-app { min-height: max(100vh, ${S(560)}) !important; }
    /* the two lower photos sit above the nav pill instead of under it */
    .spay-web #one-app figure:nth-of-type(3) { top: auto !important; bottom: ${S(104)} !important; }
    .spay-web #one-app figure:nth-of-type(5) { top: auto !important; bottom: ${S(90)} !important; }
    /* on short phones the photos also shrink with the height, clear of the heading */
    .spay-web #one-app figure { width: min(30vw, 14vh) !important; }
  }
`;

const css = `
  @media (min-width: 761px) and (min-aspect-ratio: 1601/1000) {
    .spay-web #one-app figure:nth-of-type(1) { ${w(120, 11, 220)} }
    .spay-web #one-app figure:nth-of-type(2) { ${w(110, 10.5, 210)} right: 4.5% !important; }
    .spay-web #one-app figure:nth-of-type(3) { ${w(140, 15, 300)} }
    .spay-web #one-app figure:nth-of-type(4) { ${w(140, 15, 300)} right: 9% !important; }
    .spay-web #one-app figure:nth-of-type(5) { ${w(130, 13, 270)} }
  }
${pillars}${covered}${vcVideo}${vcDesktopOnly}${plansFit}${iaOneLine}${appCardFit}${oneAppFull}`;

export default css;
