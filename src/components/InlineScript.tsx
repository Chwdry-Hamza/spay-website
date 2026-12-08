"use client";

import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * An inline `<script>` that lives in the server HTML only.
 *
 * It is in the HTML the server sends, so the browser runs it while parsing the
 * page, before first paint, exactly like a plain `<script>`. Hydration keeps
 * that element as it is.
 *
 * When React has to build the tree in the browser instead, which the dev
 * server does for a 404 page, a `<script>` it creates would never run, and
 * React 19 warns "Encountered a script tag while rendering React component".
 * In that case this renders nothing: the script has already run from the HTML,
 * or there was no HTML for it to run from.
 */
export default function InlineScript({ code, id }: { code: string; id?: string }) {
  // true while hydrating server HTML, false when React builds the tree in the browser
  const fromServer = useSyncExternalStore(noop, () => false, () => true);
  // Kept from the first render, so the hydrated element stays in place afterwards.
  const [keep] = useState(fromServer);
  return keep ? <script id={id} dangerouslySetInnerHTML={{ __html: code }} /> : null;
}
