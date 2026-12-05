import { k } from './k';

export const SPRITES = {
  girafa: 'girafa',
  girafa_lg: 'girafa_lg',
  bath: 'bath',
  bath_lg: 'bath_lg',
  bg: 'bg',
  coral: 'coral'
} as const;

export const BG_SIZE = { width: 1376, height: 768 };

export const loadSprites = () => {
  k.loadSprite(SPRITES.girafa, '/sprites/girafe-spriteshit.png', {
    sliceX: 7,
    sliceY: 5,
    anims: {
      run: { from: 0, to: 6, loop: true, speed: 10 }
    }
  });
  k.loadSprite(SPRITES.girafa_lg, '/sprites/girafe-spriteshit.png', {
    sliceX: 7,
    sliceY: 5,
    anims: {
      sit: { from: 21, to: 27, loop: false, speed: 5 }
    }
  });
  k.loadSprite(SPRITES.bath, '/sprites/bath.png');
  k.loadSprite(SPRITES.bath_lg, '/sprites/bath_og.png');
  k.loadSprite(SPRITES.bg, '/sprites/background.png');
  k.loadSprite(SPRITES.coral, '/sprites/coral.svg');
};
