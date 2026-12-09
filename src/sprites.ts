import { k } from './k';

export const SPRITES = {
  girafa: 'girafa',
  girafa_lg: 'girafa_lg',
  bath: 'bath',
  bath_lg: 'bath_lg',
  bath_front: 'bath_front',
  bg: 'bg',
  coral: 'coral'
} as const;

export const BG_SIZE = { width: 1376, height: 768 };

export const loadSprites = () => {
  // 7×2 sheet of 256×256 cells: row 0 = swim (faces left), row 1 = sit.
  k.loadSprite(SPRITES.girafa, '/sprites/girafa-sheet.png', {
    sliceX: 7,
    sliceY: 2,
    anims: {
      run: { from: 0, to: 6, loop: true, speed: 10 }
    }
  });
  k.loadSprite(SPRITES.girafa_lg, '/sprites/girafa-sheet.png', {
    sliceX: 7,
    sliceY: 2,
    anims: {
      sit: { from: 7, to: 13, loop: false, speed: 5 }
    }
  });
  k.loadSprite(SPRITES.bath, '/sprites/bath-hq_sm.png');
  k.loadSprite(SPRITES.bath_lg, '/sprites/bath-hq.png');
  // Front of the tub only, same canvas as bath_lg: draw it over the giraffe so she sits *in* the bath.
  k.loadSprite(SPRITES.bath_front, '/sprites/bath-hq_front.png');
  k.loadSprite(SPRITES.bg, '/sprites/background.png');
  k.loadSprite(SPRITES.coral, '/sprites/coral.svg');
};
