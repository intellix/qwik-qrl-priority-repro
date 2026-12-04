import { component$ } from '@qwik.dev/core';
import { Level5 } from './level-5';

export const Level4 = component$(() => (
  <div>
    level-4 render
    <Level5 />
  </div>
));
