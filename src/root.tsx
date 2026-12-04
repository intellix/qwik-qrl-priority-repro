import { component$ } from "@qwik.dev/core";
import {
  DocumentHeadTags,
  RouterOutlet,
  useLocation,
  useQwikRouter,
} from "@qwik.dev/router";


/** Records every modulepreload link the preloader adds (it removes them once loaded), then labels each chunk. */
const PRELOAD_REPORT = `
(() => {
  const seen = new Map();
  const label = async (href) => {
    try {
      const text = await (await fetch(href)).text();
      const m = text.match(/render:(\\w+)/);
      return m ? m[1] + ' render' : '';
    } catch { return ''; }
  };
  const render = () => {
    const body = document.querySelector('#preloads tbody');
    if (!body) return;
    const rows = [...seen.values()].sort((a, b) => (b.label > a.label) - (b.label < a.label) || a.href.localeCompare(b.href));
    const DEPTH = { 'ProductCard render': 0, 'DetailsDialog render': 1, 'ReviewsTab render': 2, 'ReviewForm render': 3, 'PhotoUploader render': 4, 'PhotoCropper render': 5 };
    body.innerHTML = rows.map((r) => '<tr><td>' + r.href.split('/').pop() + '</td><td>' + (r.label || '') + '</td><td>' + (r.label in DEPTH ? DEPTH[r.label] : '') + '</td><td>' + (r.priority ?? '(none) = High') + '</td></tr>').join('');
  };
  new MutationObserver((records) => {
    for (const rec of records) for (const node of rec.addedNodes) {
      if (node.tagName !== 'LINK' || node.rel.toLowerCase() !== 'modulepreload' || seen.has(node.href)) continue;
      const row = { href: node.href, priority: node.getAttribute('fetchpriority'), label: '' };
      seen.set(node.href, row);
      label(node.href).then((l) => { row.label = l; render(); });
    }
  }).observe(document.head, { childList: true });
  addEventListener('DOMContentLoaded', render);
})();
`;

export default component$(() => {
  useQwikRouter();
  const { url } = useLocation();

  /**
   * This is the root of a QwikRouter site. It contains the document's `<head>` and `<body>`. You can adjust them as you see fit.
   */

  return (
    <>
      <head>
        <meta charset="utf-8" />
        <script dangerouslySetInnerHTML={PRELOAD_REPORT} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

        <DocumentHeadTags />

        <link rel="canonical" href={url.href} />
      </head>
      <body>
        <RouterOutlet />
      </body>
    </>
  );
});
