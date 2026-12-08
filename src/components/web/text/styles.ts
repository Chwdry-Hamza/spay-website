import article from "../article/styles";
import blog from "../blog/extra";

/*
 * Text pages (search, legal, CMS pages, 404) reuse the article template's
 * typography — `.ar-wrap`, `.ar-body`, `.ar-text` — without the cover photo.
 * The few things an article does not have are below.
 */
const S = (px: number) => `calc(${px}px * var(--s, 1))`;

const css = `
  .spay-web .tx-page .ar-body { margin-top: ${S(40)}; }
  @media (max-width: 760px) { .spay-web .tx-page .ar-body { margin-top: 24px; } }
  .spay-web .tx-page .ar-text > :first-child { margin-top: 0; }
  .spay-web .tx-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: ${S(32)}; }
  .spay-web a.tx-btn { display: inline-flex; align-items: center; gap: 8px; padding: ${S(14)} ${S(24)}; border-radius: 999px; font-size: ${S(15)}; font-weight: 600; text-decoration: none; transition: background .25s ease, color .25s ease, border-color .25s ease; }
  .spay-web a.tx-btn, .spay-web a.tx-btn:hover { color: #ffffff; }
  .spay-web a.tx-btn { background: #118EA3; }
  .spay-web a.tx-btn:hover { background: #0d7385; }
  .spay-web a.tx-btn.ghost { background: transparent; color: #0e1512; border: 1px solid rgba(14,21,18,0.2); }
  .spay-web a.tx-btn.ghost:hover { border-color: #0e1512; color: #0e1512; }

  /* search */
  .spay-web .tx-page .bl-search { max-width: ${S(560)}; margin-top: ${S(28)}; padding-left: ${S(22)}; }
  .spay-web .tx-page .bl-search input { width: auto; flex: 1; font-size: ${S(17)}; padding: ${S(14)} 0; }
  .spay-web .tx-page .bl-search button { width: ${S(44)}; height: ${S(44)}; }
  .spay-web .tx-page .bl-search svg { width: ${S(20)}; height: ${S(20)}; }
  .spay-web .tx-hits { list-style: none; margin: 0; padding: 0; }
  .spay-web .tx-hits li { border-top: 1px solid rgba(14,21,18,0.1); }
  .spay-web .tx-hits li:first-child { border-top: 0; }
  .spay-web .tx-hits a { display: block; padding: ${S(26)} 0; text-decoration: none; color: inherit; }
  .spay-web .tx-hits li:first-child a { padding-top: 0; }
  .spay-web .tx-hits .ar-meta { font-size: ${S(13)}; }
  .spay-web .ar-text .tx-hits h2 { margin: ${S(8)} 0 0; transition: color .25s ease; }
  .spay-web .tx-hits a:hover h2 { color: #118EA3; }
  .spay-web .ar-text .tx-hits p { margin-top: ${S(8)}; }

  /* legal: CMS text keeps its own line breaks; lists keep their bullets */
  .spay-web .tx-legal p { white-space: pre-line; }
  .spay-web .tx-legal ul { margin: ${S(14)} 0 0; padding-left: 1.3em; list-style: disc; }
  .spay-web .tx-legal li { margin-top: ${S(8)}; font-size: clamp(16px, 1.2vw, ${S(20)}); line-height: 1.75; color: #3d4a4d; }
  /* each section is its own <div>, so the article's h2:first-child rule would
     zero every heading's top margin; only the very first keeps none */
  .spay-web .tx-legal .ar-text > div > h2:first-child { margin-top: ${S(40)}; }
  .spay-web .tx-legal .ar-text > div:first-child > h2:first-child { margin-top: 0; }
  .spay-web .tx-legal strong { color: #0e1512; font-weight: 600; }
`;

export default article + blog + css;
