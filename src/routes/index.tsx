import { component$ } from '@qwik.dev/core';

import { ProductCard } from '../components/product/product-card';

export default component$(() => {
  return (
    <main>
      <h1>One re-render makes every unopened level behind a component high priority</h1>
      <p>
        <code>&lt;ProductCard/&gt;</code> is rendered on the server and re-renders once in the browser when its price
        arrives (a <code>useVisibleTask$</code> sets a signal its body reads). The card has a closed details dialog;
        inside it, each level renders the next only when opened: <code>DetailsDialog</code> →{' '}
        <code>ReviewsTab</code> → <code>ReviewForm</code> → <code>PhotoUploader</code> → <code>PhotoCropper</code>.
        Nothing is opened. Qwik's preloader preloads their code; the table shows each preload link's{' '}
        <code>fetchpriority</code> (none = Chrome's default <b>High</b>).
      </p>
      <ProductCard />
      <table id="preloads">
        <thead>
          <tr>
            <th>chunk</th>
            <th>contains</th>
            <th>QRL edges from ProductCard's render</th>
            <th>fetchpriority</th>
          </tr>
        </thead>
        <tbody />
      </table>
    </main>
  );
});
