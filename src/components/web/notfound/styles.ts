/* The 404 page (NotFoundPage.tsx). Teal #118EA3 and ink #0e1512 are the
 * design's colours; glass surfaces match the language menu and pill nav. */
const css = `
  .spay-web .nf {
    position: relative; overflow: hidden; isolation: isolate; box-sizing: border-box;
    min-height: 100vh; min-height: 100svh;
    margin-top: -110px; padding: 130px 24px 56px;
    display: flex; align-items: center; justify-content: center;
    background: #f3f2ed; text-align: center;
  }
  @media (max-width: 1080px) { .spay-web .nf { padding-bottom: 130px; } }
  @media (max-width: 760px) { .spay-web .nf { margin-top: -80px; padding: 112px 20px 120px; } }

  .spay-web .nf-glow { position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background:
      radial-gradient(42% 38% at 50% 46%, rgba(17,142,163,0.20), transparent 70%),
      radial-gradient(30% 30% at 18% 80%, rgba(17,142,163,0.10), transparent 70%),
      radial-gradient(30% 30% at 84% 18%, rgba(120,200,210,0.16), transparent 70%); }
  .spay-web .nf-glow::after { content: ""; position: absolute; inset: 0;
    background-image: linear-gradient(rgba(14,21,18,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(14,21,18,0.05) 1px, transparent 1px);
    background-size: 56px 56px;
    -webkit-mask-image: radial-gradient(60% 55% at 50% 50%, #000 20%, transparent 75%);
    mask-image: radial-gradient(60% 55% at 50% 50%, #000 20%, transparent 75%); }

  .spay-web .nf-in { position: relative; width: 100%; max-width: 760px; display: flex; flex-direction: column; align-items: center; }

  .spay-web .nf-num { display: flex; align-items: center; justify-content: center; gap: 0.06em; margin: 0 0 6px;
    font-size: clamp(110px, min(22vw, 24vh), 260px); font-weight: 800; line-height: 0.9; letter-spacing: -0.06em;
    color: #0e1512; user-select: none; }
  .spay-web .nf-num > span:not(.nf-coin) {
    background: linear-gradient(180deg, #0e1512 30%, #3c6b73 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  .spay-web .nf-coin { position: relative; width: 0.74em; height: 0.74em; margin: 0 0.04em; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    background: radial-gradient(circle at 32% 28%, #5fd0de, #118EA3 55%, #0b6474);
    box-shadow: inset 0 -0.04em 0.08em rgba(0,0,0,0.25), inset 0 0.03em 0.06em rgba(255,255,255,0.5), 0 0.08em 0.2em rgba(17,142,163,0.35);
    animation: nf-float 5s ease-in-out infinite; }
  .spay-web .nf-coin svg { width: 46%; height: 46%; fill: none; stroke: #ffffff; stroke-width: 2.4; stroke-linecap: round; }

  .spay-web .nf h1 { margin: 0; font-size: clamp(30px, 4vw, 52px); font-weight: 700; line-height: 1.08; letter-spacing: -0.035em; color: #0e1512; text-wrap: balance; }
  .spay-web .nf-lead { margin: 16px 0 0; max-width: 34em; font-size: clamp(16px, 1.4vw, 19px); line-height: 1.6; color: #4a5560; text-wrap: pretty; }

  .spay-web .nf-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }
  .spay-web a.nf-btn { display: inline-flex; align-items: center; gap: 10px; padding: 15px 26px; border-radius: 999px;
    font-size: 15px; font-weight: 600; text-decoration: none; color: #ffffff; background: #118EA3;
    box-shadow: 0 10px 24px rgba(17,142,163,0.28); transition: background .25s ease, transform .25s ease, box-shadow .25s ease; }
  .spay-web a.nf-btn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s ease; }
  .spay-web a.nf-btn:hover { background: #0d7385; color: #ffffff; transform: translateY(-2px); box-shadow: 0 14px 30px rgba(17,142,163,0.34); }
  .spay-web a.nf-btn:hover svg { transform: translateX(3px); }
  .spay-web a.nf-btn.ghost { color: #0e1512; background: rgba(255,255,255,0.55); border: 1px solid rgba(14,21,18,0.14); box-shadow: none;
    -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
  .spay-web a.nf-btn.ghost:hover { color: #0e1512; background: #ffffff; border-color: rgba(14,21,18,0.3); }
  .spay-web a.nf-btn:focus-visible, .spay-web a.nf-link:focus-visible { outline: 2px solid #118EA3; outline-offset: 3px; }

  .spay-web .nf-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 32px; padding-top: 24px;
    border-top: 1px solid rgba(14,21,18,0.1); width: 100%; max-width: 560px; }
  .spay-web a.nf-link { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 14px;
    font-size: 14px; font-weight: 600; color: #0e1512; text-decoration: none;
    background: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.85);
    transition: background .2s ease, transform .2s ease, color .2s ease; }
  .spay-web a.nf-link svg { width: 18px; height: 18px; fill: currentColor; color: #118EA3; }
  .spay-web a.nf-link:hover { background: #ffffff; transform: translateY(-2px); color: #0e1512; }

  .spay-web[data-rtl] a.nf-btn svg { transform: scaleX(-1); }
  .spay-web[data-rtl] a.nf-btn:hover svg { transform: scaleX(-1) translateX(3px); }

  .spay-web .nf-a { animation: nf-in .8s cubic-bezier(.2,.7,.2,1) both; }
  .spay-web .nf-a:nth-child(2) { animation-delay: .08s; }
  .spay-web .nf-a:nth-child(3) { animation-delay: .16s; }
  .spay-web .nf-a:nth-child(4) { animation-delay: .24s; }
  .spay-web .nf-a:nth-child(5) { animation-delay: .32s; }
  @keyframes nf-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
  @keyframes nf-float { 0%, 100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-0.06em) rotate(6deg); } }

  @media (prefers-reduced-motion: reduce) {
    .spay-web .nf-a, .spay-web .nf-coin { animation: none; }
    .spay-web a.nf-btn, .spay-web a.nf-link, .spay-web a.nf-btn svg { transition: none; }
    .spay-web a.nf-btn:hover, .spay-web a.nf-link:hover, .spay-web a.nf-btn:hover svg { transform: none; }
    .spay-web[data-rtl] a.nf-btn:hover svg { transform: scaleX(-1); }
  }
`;

export default css;
