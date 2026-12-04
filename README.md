# Qwik preloader: one re-render makes every unopened level high priority

A minimal reproduction for Qwik 2's preloader (`@qwik.dev/core` from `main`, `b0aaec6af`, via pkg.pr.new).

**Live:** https://intellix.github.io/qwik-qrl-priority-repro/ (open in Chrome; the table fills in about a second
after load).

## The repro

- `src/components/product/`: `ProductCard` has a closed details dialog. Each level renders the next only when a button
  opens it: `DetailsDialog` → `ReviewsTab` → `ReviewForm` → `PhotoUploader` → `PhotoCropper`. Each component is in
  its own module, so `PhotoCropper`'s render is 5 QRL edges from `ProductCard`'s render.
- `ProductCard` is rendered on the server and re-renders once in the browser when its price arrives: a
  `useVisibleTask$` sets a signal its body reads (a fetch in a real app). **Nothing opens the dialog, and nothing
  references it but the card's own `{open.value && <DetailsDialog />}`.**
- `src/root.tsx`: a small inline script records every `<link rel="modulepreload">` the preloader adds (it removes
  them once loaded) and fills the page's table: each chunk, which component's render it holds, and its
  `fetchpriority`.

## Result

| contains | QRL edges from `ProductCard`'s render | fetchpriority | Chrome priority |
| --- | --- | --- | --- |
| ProductCard render | 0 | (none) | High |
| DetailsDialog render | 1 | (none) | High |
| ReviewsTab render | 2 | (none) | High |
| ReviewForm render | 3 | (none) | High |
| PhotoUploader render | 4 | (none) | High |
| PhotoCropper render | 5 | (none) | High |

**Control:** remove the re-render (render `{price.value}` in JSX instead of reading it in the body, or drop the
task), and the idle preloader fetches the same six renders at **Low**.

## Why

When the card re-renders, its render QRL runs and its chunk is hinted at priority 1. Its dependencies inherit a
priority in `packages/qwik/src/core/preloader/queue.ts`:

```ts
const isHighestPriority = (bundle: BundleImport) => bundle.$priority$ >= 0.99;
// processAdjustmentFrame
$priority$: isHighestPriority(bundle) ? (dep.$isStatic$ ? 1 : 0.99) : bundle.$priority$,
```

A QRL edge (the dialog's render, a handler, a task) gets 0.99, but 0.99 is still "highest", so that segment's own QRL
edges get 0.99 again, at any depth. Everything reachable from a component that re-rendered is preloaded without
`fetchpriority="low"`, so Chrome fetches it at **High**, competing with what the page needs now (images, the LCP).

**Expected:** a QRL edge lowers the priority below the "highest" threshold (or "highest" crosses at most one QRL
edge), so code behind segments that haven't run (an unopened dialog's levels) preloads at Low.

In a real app every component that re-renders after load (live data, a lobby, a carousel) pulls in its whole unopened
subtree (dialogs, menus, tabs, forms) at High. On our home page that is over 1,000 of ~1,600 JS files.

## Run

```sh
npm install
npm run preview   # builds, then serves http://localhost:4173
```

The live page is the same app pre-rendered by Qwik Router's static adapter (`npm run build.static`, deployed by
`.github/workflows/pages.yml`). DevTools → Network → Priority shows the same as the table.
