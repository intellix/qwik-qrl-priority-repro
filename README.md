# Qwik preloader: "highest priority" crosses every QRL edge

A minimal reproduction for Qwik 2's preloader (`@qwik.dev/core` from `main`, `b0aaec6af`, via pkg.pr.new).

When a QRL runs, its chunk is hinted at priority 1. Its dependencies inherit a priority, in
`packages/qwik/src/core/preloader/queue.ts`:

```ts
const isHighestPriority = (bundle: BundleImport) => bundle.$priority$ >= 0.99;
// processAdjustmentFrame
$priority$: isHighestPriority(bundle) ? (dep.$isStatic$ ? 1 : 0.99) : bundle.$priority$,
```

A dynamic dependency (a QRL edge: a `component$`'s render, a task, a handler) gets 0.99. But 0.99 is still "highest",
so that segment's own QRL edges get 0.99 again, at any depth. Every bundle reachable from a QRL that ran is preloaded
without `fetchpriority="low"`, so Chrome fetches it at **High**.

**Live:** https://intellix.github.io/qwik-qrl-priority-repro/ (open in Chrome; the table fills in once the idle
preloader runs, about a second after load).

## The repro

- `src/components/chain/level-1.tsx` … `level-6.tsx`: each `LevelN` is a `component$` in its own module that renders
  `LevelN+1`. The render of `Level6` is 6 QRL edges from `Level1`'s module.
- `src/components/registry.ts`: statically imports `Level1`, like an app's component registry.
- `src/routes/index.tsx`: a `useVisibleTask$` reads the registry on load. **Nothing renders any `LevelN`.**
- `src/root.tsx`: a small inline script records every `<link rel="modulepreload">` the preloader adds (it removes
  them once loaded) and fills the page's table: each chunk, which level's render it holds, and its `fetchpriority`.

## Run

```sh
npm install
npm run preview   # builds, then serves http://localhost:4173
```

The live page is the same app pre-rendered by Qwik Router's static adapter (`npm run build.static`, deployed by
`.github/workflows/pages.yml`).

Open the page (Chrome) and wait a second for the idle preloader. DevTools → Network → Priority shows the same thing.

## Result

| chunk | contains | fetchpriority | Chrome priority |
| --- | --- | --- | --- |
| … | level-1 render | (none) | High |
| … | level-2 render | (none) | High |
| … | level-3 render | (none) | High |
| … | level-4 render | (none) | High |
| … | level-5 render | (none) | High |
| … | level-6 render | (none) | High |

All six renders, none of which is on the page, are preloaded at High because one task that ran links the registry.

**Expected:** a QRL edge lowers the priority below the "highest" threshold (or "highest" crosses at most one QRL edge),
so that code reachable only through segments that haven't run preloads at Low, after what the page needs.

## Why it matters

In a real app with a CMS component registry (every CMS component linked statically, so a page or overlay renders
without discovering its code one import per round trip), the registry loader runs on every page. On our home page that
makes **1,297 of 1,602** JS files High priority. Only 237 are static imports of code that ran; the rest are 1–6 QRL
edges away:

| QRL edges from code that ran | High files | High if the rule stopped there |
| --- | --- | --- |
| 0 | 237 | 237 |
| 1 | 316 | 553 |
| 2 | 383 | 936 |
| 3 | 210 | 1,146 |
| 4–6 | 150 | 1,296 |

Each CMS component added grows the High set by its whole QRL subtree, competing with what the page needs (images,
the LCP).
