import { component$, useVisibleTask$ } from '@qwik.dev/core';

import { registry } from '../components/registry';

export default component$(() => {
  // Runs on load, like an app's provider reading its component registry. Nothing here renders <Level1/>.
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    console.log('registry entries:', Object.keys(registry));
  });

  return (
    <main>
      <h1>A QRL that runs makes everything behind its QRL edges high priority</h1>
      <p>
        This page's <code>useVisibleTask$</code> reads a registry that statically imports <code>Level1</code>. Each{' '}
        <code>LevelN</code> renders <code>LevelN+1</code>, so the render of <code>Level6</code> is 6 QRL edges away. None of
        them is ever rendered. Qwik's preloader preloads them all, and the table below shows each preload link's{' '}
        <code>fetchpriority</code> (no attribute = Chrome's default <b>High</b>).
      </p>
      <table id="preloads">
        <thead>
          <tr>
            <th>chunk</th>
            <th>contains</th>
            <th>fetchpriority</th>
          </tr>
        </thead>
        <tbody />
      </table>
    </main>
  );
});
