import { component$ } from '@qwik.dev/core';
import { Level6 } from './level-6';

export const Level5 = component$(() => (
  <div>
    level-5 render
    <Level6 />
  </div>
));
