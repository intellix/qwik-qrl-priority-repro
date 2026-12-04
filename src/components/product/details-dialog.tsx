import { component$, useSignal } from '@qwik.dev/core';
import { ReviewsTab } from './reviews-tab';

export const DetailsDialog = component$(() => {
  const open = useSignal(false);
  return (
    <section>
      <p>render:DetailsDialog</p>
      <button onClick$={() => (open.value = true)}>Reviews</button>
      {open.value && <ReviewsTab />}
    </section>
  );
});
