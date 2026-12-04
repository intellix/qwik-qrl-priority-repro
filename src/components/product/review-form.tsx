import { component$, useSignal } from '@qwik.dev/core';
import { PhotoUploader } from './photo-uploader';

export const ReviewForm = component$(() => {
  const open = useSignal(false);
  return (
    <section>
      <p>render:ReviewForm</p>
      <button onClick$={() => (open.value = true)}>Add photos</button>
      {open.value && <PhotoUploader />}
    </section>
  );
});
