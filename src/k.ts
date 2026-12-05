import kaplay from 'kaplay';
import { GAME_HEIGHT, GAME_WIDTH } from './consts';

export const k = kaplay({
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  letterbox: true,
  global: false,
  background: [46, 198, 254],
  touchToMouse: true,
  buttons: {
    jump: { keyboard: ['space', 'up', 'w'], mouse: 'left' }
  }
});

export type Ctx = typeof k;
