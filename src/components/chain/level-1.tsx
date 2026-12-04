import { component$ } from '@qwik.dev/core';
import { Level2 } from './level-2';

export const Level1 = component$(() => (
  <div>
    level-1 render
    <Level2 />
  </div>
));
