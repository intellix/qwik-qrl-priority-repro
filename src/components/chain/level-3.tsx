import { component$ } from '@qwik.dev/core';
import { Level4 } from './level-4';

export const Level3 = component$(() => (
  <div>
    level-3 render
    <Level4 />
  </div>
));
