import { component$, useSignal } from '@qwik.dev/core';
import { PhotoCropper } from './photo-cropper';

export const PhotoUploader = component$(() => {
  const open = useSignal(false);
  return (
    <section>
      <p>render:PhotoUploader</p>
      <button onClick$={() => (open.value = true)}>Crop</button>
      {open.value && <PhotoCropper />}
    </section>
  );
});
