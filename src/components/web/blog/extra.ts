/*
 * Hand-written additions to the generated blog CSS (styles.ts), for what the
 * design's sample list did not have: chips that are links, a search box, a
 * pager and an empty state. Same tokens as the design's `.bl-chip`.
 */
const S = (px: number) => `calc(${px}px * var(--s, 1))`;

const css = `
  .spay-web a.bl-chip { display: inline-block; text-decoration: none; }
  /* .spay-web a:hover (in web.css) outranks .bl-chip on colour */
  .spay-web a.bl-chip:hover { color: #0e1512; }
  .spay-web a.bl-chip.on, .spay-web a.bl-chip.on:hover { color: #ffffff; }
  .spay-web .bl-cats { display: contents; }

  /* The search box: a button that opens the search popup (BlogSearch). */
  .spay-web a.bl-search { display: flex; align-items: center; gap: ${S(8)}; border: 1px solid rgba(14,21,18,0.12); border-radius: 999px; padding: 0 ${S(4)} 0 ${S(18)}; text-decoration: none; cursor: text; transition: border-color .25s ease; }
  .spay-web a.bl-search:hover, .spay-web a.bl-search:focus-visible { border-color: #118EA3; outline: none; }
  .spay-web .bl-search-ph { font-size: ${S(14)}; font-weight: 500; color: #6b7678; width: ${S(150)}; padding: ${S(10)} 0; }
  .spay-web .bl-search-ic { color: #0e1512; width: ${S(34)}; height: ${S(34)}; border-radius: 999px; display: grid; place-items: center; transition: background .25s ease, color .25s ease; }
  .spay-web a.bl-search:hover .bl-search-ic { background: #118EA3; color: #ffffff; }
  .spay-web .bl-search svg { width: ${S(18)}; height: ${S(18)}; }
  /* The same box as a real form, on the /search page (text/styles.ts sizes it). */
  .spay-web form.bl-search { display: flex; align-items: center; gap: ${S(8)}; border: 1px solid rgba(14,21,18,0.12); border-radius: 999px; padding: 0 ${S(4)} 0 ${S(18)}; background: transparent; transition: border-color .25s ease; }
  .spay-web form.bl-search:hover, .spay-web form.bl-search:focus-within { border-color: #118EA3; }
  .spay-web form.bl-search input { appearance: none; -webkit-appearance: none; border: 0; outline: none; background: transparent; box-shadow: none; font: inherit; font-size: ${S(14)}; font-weight: 500; color: #0e1512; width: ${S(150)}; min-width: 0; padding: ${S(10)} 0; }
  .spay-web form.bl-search input::placeholder { color: #6b7678; opacity: 1; }
  .spay-web form.bl-search input::-webkit-search-cancel-button, .spay-web form.bl-search input::-webkit-search-decoration { -webkit-appearance: none; display: none; }
  .spay-web form.bl-search button { appearance: none; -webkit-appearance: none; flex: none; border: 0; padding: 0; background: transparent; color: #0e1512; width: ${S(34)}; height: ${S(34)}; border-radius: 999px; display: grid; place-items: center; cursor: pointer; transition: background .25s ease, color .25s ease; }
  .spay-web form.bl-search button:hover, .spay-web form.bl-search button:focus-visible { background: #118EA3; color: #ffffff; outline: none; }

  /* The search popup */
  .spay-web .bs-root { position: fixed; inset: 0; z-index: 300; display: flex; justify-content: center; align-items: flex-start; padding: clamp(16px, 12vh, 140px) 16px 16px; }
  .spay-web .bs-backdrop { position: absolute; inset: 0; background: rgba(8,24,27,0.55); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); opacity: 0; transition: opacity .22s ease; }
  .spay-web .bs-card { position: relative; width: min(680px, 100%); max-height: calc(100vh - clamp(32px, 16vh, 180px)); display: flex; flex-direction: column; background: #ffffff; border-radius: 24px; box-shadow: 0 30px 80px rgba(8,24,27,0.28); overflow: hidden; opacity: 0; transform: translateY(16px) scale(0.98); transition: opacity .22s ease, transform .22s ease; }
  .spay-web .bs-root.on .bs-backdrop { opacity: 1; }
  .spay-web .bs-root.on .bs-card { opacity: 1; transform: none; }
  .spay-web .bs-field { display: flex; align-items: center; gap: 12px; padding: 18px 20px; border-bottom: 1px solid rgba(14,21,18,0.08); color: #118EA3; }
  .spay-web .bs-field > svg { width: 22px; height: 22px; flex: none; }
  .spay-web .bs-field input { flex: 1; min-width: 0; appearance: none; -webkit-appearance: none; border: 0; outline: none; background: transparent; font: inherit; font-size: 18px; font-weight: 500; color: #0e1512; padding: 4px 0; }
  .spay-web .bs-field input::placeholder { color: #8a9496; opacity: 1; }
  .spay-web .bs-field input::-webkit-search-cancel-button { display: none; }
  .spay-web .bs-spin { width: 18px; height: 18px; flex: none; border-radius: 50%; border: 2px solid rgba(17,142,163,0.2); border-top-color: #118EA3; animation: bs-spin .7s linear infinite; }
  @keyframes bs-spin { to { transform: rotate(360deg); } }
  .spay-web .bs-close { appearance: none; flex: none; border: 1px solid rgba(14,21,18,0.12); background: #f3f2ed; color: #4a5558; font: inherit; font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 8px; cursor: pointer; transition: border-color .2s ease, color .2s ease; }
  .spay-web .bs-close:hover { border-color: #118EA3; color: #118EA3; }
  .spay-web .bs-body { overflow-y: auto; overscroll-behavior: contain; padding: 8px; }
  .spay-web .bs-note { margin: 0; padding: 22px 14px; font-size: 15px; line-height: 1.5; color: #6b7678; text-align: center; }
  .spay-web .bs-list { list-style: none; margin: 0; padding: 0; }
  .spay-web .bs-list a { display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border-radius: 14px; text-decoration: none; color: #0e1512; }
  .spay-web .bs-list a.on, .spay-web .bs-list a:focus-visible { background: rgba(17,142,163,0.08); outline: none; }
  .spay-web .bs-list a:hover { color: #0e1512; }
  .spay-web .bs-cat { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #118EA3; }
  .spay-web .bs-title { font-size: 16px; font-weight: 700; line-height: 1.35; }
  .spay-web .bs-ex { font-size: 14px; line-height: 1.45; color: #6b7678; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
  .spay-web .bs-foot { border-top: 1px solid rgba(14,21,18,0.08); padding: 12px 20px; }
  .spay-web .bs-foot a { font-size: 14px; font-weight: 600; color: #118EA3; text-decoration: none; }
  .spay-web .bs-foot a:hover { color: #0d7385; }
  @media (max-width: 600px) {
    .spay-web .bs-root { padding: 10px; }
    .spay-web .bs-card { border-radius: 18px; max-height: calc(100vh - 20px); }
    .spay-web .bs-field { padding: 14px 14px; }
    .spay-web .bs-field input { font-size: 16px; }
  }
  @media (prefers-reduced-motion: reduce) { .spay-web .bs-backdrop, .spay-web .bs-card { transition: none; } .spay-web .bs-spin { animation-duration: 1.6s; } }

  /* Category and tag pages have no featured post above the heading bar, and
     with the hero gone the bar opens the page: no gap above it. */
  .spay-web .bl-wrap > .bl-bar:first-child { margin-top: 0; }
  .spay-web .bl-intro { margin: ${S(10)} 0 0; max-width: ${S(620)}; font-size: clamp(15px, 1.1vw, ${S(18)}); line-height: 1.5; color: #4a5558; }

  .spay-web .bl-pager { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; margin-top: ${S(72)}; }
  .spay-web .bl-gap { color: #6b7678; padding: 0 4px; }
  .spay-web .bl-empty { margin: ${S(40)} 0 0; font-size: clamp(16px, 1.2vw, ${S(20)}); line-height: 1.5; color: #4a5558; }

  @media (max-width: 900px) {
    /* the design's sideways-scrolling chip row moves to the category list,
       so the search box keeps its own full-width line under it */
    .spay-web .bl-chips { flex-direction: column; align-items: stretch; flex-wrap: nowrap; gap: 12px; width: 100%; overflow: visible; margin: 0; padding: 0; }
    .spay-web .bl-cats { display: flex; gap: 8px; flex-wrap: nowrap; overflow-x: auto; margin: 0 -18px; padding: 0 18px 4px; scrollbar-width: none; }
    .spay-web .bl-cats::-webkit-scrollbar { display: none; }
    .spay-web .bl-search-ph { width: auto; flex: 1; font-size: 15px; }
    .spay-web .bl-pager { margin-top: 48px; }
  }

  /* Article: what a CMS body has beyond the design's h2 + p */
  .spay-web .ar-text .spay-post { font-size: clamp(16px, 1.2vw, ${S(20)}); color: #3d4a4d; }
  .spay-web .ar-text .spay-post a { color: #118EA3; }
  .spay-web .ar-text .spay-post a:hover { color: #0d7385; }
  .spay-web .ar-text h3 { margin: ${S(30)} 0 0; font-size: clamp(19px, 1.5vw, ${S(26)}); line-height: 1.25; letter-spacing: -0.02em; font-weight: 700; color: #0e1512; }
  .spay-web .ar-text li { font-size: clamp(16px, 1.2vw, ${S(20)}); line-height: 1.7; color: #3d4a4d; }
  /* Article reading guide (article/ArticleToc, motion initToc). The list sits
     in the free column left of the text from 1420px, where it fits between
     the side nav pill and the text; below that only the top bar shows. */
  .spay-web .ar-main { position: relative; }
  .spay-web .ar-text [id] { scroll-margin-top: 32px; }
  .spay-web .ar-toc { display: none; }
  .spay-web .ar-progress { position: fixed; z-index: 70; top: 0; left: 0; right: 0; height: 3px; pointer-events: none; }
  .spay-web .ar-progress > span { display: block; height: 100%; background: #118EA3; transform: scaleX(0); transform-origin: left center; }
  @media (min-width: 1420px) {
    .spay-web .ar-progress { display: none; }
    .spay-web .ar-toc { display: block; position: absolute; top: 0; bottom: 0; right: calc(100% + ${S(44)}); width: 190px; }
    .spay-web .ar-toc-in { position: sticky; top: 96px; max-height: calc(100vh - 140px); overflow-y: auto; scrollbar-width: none; padding-left: 12px; margin-left: -12px; }
    /* overflow-y: auto clips sideways too: the padding keeps the current dot (which sits over the line) whole */
    .spay-web .ar-toc-in::-webkit-scrollbar { display: none; }
  }
  @media (min-width: 1500px) { .spay-web .ar-toc { width: ${S(220)}; } }
  .spay-web .ar-toc-label { display: flex; flex-direction: column; gap: 8px; margin: 0 0 18px; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #6b7678; }
  .spay-web .ar-toc-left { align-self: flex-start; padding: 4px 10px; border-radius: 999px; background: rgba(17,142,163,0.1); color: #0d7385; font-size: 12px; letter-spacing: 0; text-transform: none; font-variant-numeric: tabular-nums; }
  .spay-web .ar-toc-track { position: relative; padding-left: 20px; }
  .spay-web .ar-toc-track::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 2px; border-radius: 2px; background: rgba(14,21,18,0.1); }
  .spay-web .ar-toc-fill { position: absolute; left: 0; top: 0; width: 2px; height: 0; border-radius: 2px; background: #118EA3; transition: height .18s linear; }
  .spay-web .ar-toc ol { list-style: none; margin: 0; padding: 0; }
  .spay-web .ar-toc li { margin: 0; padding: 0; }
  .spay-web .ar-toc a { position: relative; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; padding: 7px 0; font-size: 14px; line-height: 1.4; font-weight: 500; color: #6b7678; text-decoration: none; transition: color .25s ease; }
  .spay-web .ar-toc a:hover { color: #0e1512; }
  .spay-web .ar-toc a.done { color: #3d4a4d; }
  .spay-web .ar-toc a.on { color: #0e1512; font-weight: 700; }
  /* the current section's dot, centred on the line */
  .spay-web .ar-toc li { position: relative; }
  .spay-web .ar-toc li:has(> a.on)::before { content: ""; position: absolute; left: -24px; top: 50%; width: 10px; height: 10px; margin-top: -5px; border-radius: 50%; background: #118EA3; box-shadow: 0 0 0 4px rgba(17,142,163,0.18); }
  @media (prefers-reduced-motion: reduce) { .spay-web .ar-toc-fill { transition: none; } }

  .spay-web .ar-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: ${S(40)}; }
  .spay-web .ar-tags a.bl-chip { font-size: ${S(13)}; padding: ${S(8)} ${S(14)}; }
`;

export default css;
