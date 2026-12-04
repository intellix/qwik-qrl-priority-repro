import { component$, useSignal, useVisibleTask$ } from '@qwik.dev/core';
import { DetailsDialog } from './details-dialog';

export const ProductCard = component$(() => {
  const open = useSignal(false);
  const price = useSignal<string>();
  // The live price arrives after load (a fetch in a real app): the card re-renders once to show it.
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    price.value = '€ 19.99';
  });
  const label = price.value ?? 'loading price…';
  return (
    <section>
      <p>render:ProductCard</p>
      <p>{label}</p>
      <button onClick$={() => (open.value = true)}>Details</button>
      {open.value && <DetailsDialog />}
    </section>
  );
});
