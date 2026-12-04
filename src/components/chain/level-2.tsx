import { component$ } from '@qwik.dev/core';
import { Level3 } from './level-3';

export const Level2 = component$(() => (
  <div>
    level-2 render
    <Level3 />
  </div>
));
