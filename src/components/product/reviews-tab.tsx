import { component$, useSignal } from '@qwik.dev/core';
import { ReviewForm } from './review-form';

export const ReviewsTab = component$(() => {
  const open = useSignal(false);
  return (
    <section>
      <p>render:ReviewsTab</p>
      <button onClick$={() => (open.value = true)}>Write a review</button>
      {open.value && <ReviewForm />}
    </section>
  );
});
