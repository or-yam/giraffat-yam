import { k } from './k';
import { FLOOR_HEIGHT, FLOOR_Y, TAGS } from './consts';
import { BG_SIZE, SPRITES } from './sprites';
import { addBubbleShape } from './shapes';

const PLAYER_SCALE = 0.61;

export const addBackground = () => {
  const scale = k.height() / BG_SIZE.height;
  const w = BG_SIZE.width * scale;
  const tiles = [0, 1].map((i) => k.add([k.sprite(SPRITES.bg), k.pos(i * w, 0), k.scale(scale)]));
  return {
    scroll: (dx: number) => {
      for (const t of tiles) t.pos.x -= dx;
      for (const t of tiles) {
        if (t.pos.x <= -w) t.pos.x += w * 2;
      }
    }
  };
};

export const addFloor = () => {
  k.add([
    k.rect(k.width(), FLOOR_HEIGHT),
    k.pos(0, k.height()),
    k.anchor('botleft'),
    k.area(),
    k.body({ isStatic: true }),
    k.color(24, 72, 78)
  ]);
  k.add([k.rect(k.width(), 6), k.pos(0, FLOOR_Y + 6), k.anchor('botleft'), k.color(60, 130, 130)]);
};

export const addPlayer = () => {
  const player = k.add([
    k.sprite(SPRITES.girafa, { flipX: true }),
    k.pos(200, FLOOR_Y),
    k.anchor('bot'),
    k.scale(PLAYER_SCALE),
    // Forgiving hitbox: narrower than the sprite and trimmed at the top.
    k.area({ scale: k.vec2(0.45, 0.55) }),
    k.body(),
    k.opacity(1),
    k.color(255, 255, 255),
    k.z(10)
  ]);
  player.play('run');
  return player;
};

// Squash & stretch around the base scale.
export const squash = (obj: { scale: ReturnType<typeof k.vec2> }, sx: number, sy: number) => {
  obj.scale = k.vec2(PLAYER_SCALE * sx, PLAYER_SCALE * sy);
  k.tween(obj.scale, k.vec2(PLAYER_SCALE), 0.18, (v) => (obj.scale = v), k.easings.easeOutBack);
};

export const addDust = (x: number, y: number) => {
  for (let i = 0; i < 6; i++) {
    const dir = k.vec2(k.rand(-1, 1), k.rand(-0.6, -0.1)).unit();
    k.add([
      k.circle(k.rand(5, 10)),
      k.pos(x + k.rand(-20, 20), y - 4),
      k.color(230, 225, 205),
      k.opacity(0.9),
      k.move(dir, k.rand(60, 140)),
      k.lifespan(0.35, { fade: 0.3 }),
      k.z(9)
    ]);
  }
};

// Coral = invisible hitbox + sprite, moved together by the game loop (tag `scroll`).
// The hitbox only covers the trunk, so touching a branch tip doesn't hurt.
export const spawnCoral = (x: number, size: number) => {
  // Dark offset copy behind the coral so it pops out of the busy background.
  k.add([
    k.sprite(SPRITES.coral, { width: size, height: size }),
    k.pos(x + 5, FLOOR_Y + size * 0.06 + 3),
    k.anchor('bot'),
    k.color(20, 20, 40),
    k.opacity(0.7),
    TAGS.scroll
  ]);
  k.add([k.sprite(SPRITES.coral, { width: size, height: size }), k.pos(x, FLOOR_Y + size * 0.06), k.anchor('bot'), TAGS.scroll]);
  k.add([
    k.rect(size * 0.35, size * 0.78),
    k.pos(x, FLOOR_Y),
    k.anchor('bot'),
    k.area(),
    k.opacity(0),
    TAGS.coral,
    TAGS.scroll
  ]);
};

export const BUBBLE_RADIUS = 22;

export const spawnBubble = (x: number, y: number) => {
  addBubbleShape(x, y, BUBBLE_RADIUS, [
    k.anchor('center'),
    k.area(),
    TAGS.bubble,
    TAGS.scroll,
    { baseY: y, phase: k.rand(0, Math.PI * 2) }
  ]);
};

export const spawnBath = (x: number) =>
  k.add([k.sprite(SPRITES.bath), k.pos(x, FLOOR_Y), k.anchor('bot'), k.scale(0.95), k.area(), TAGS.bath, TAGS.scroll]);

// Little "+1" that floats up and fades.
export const addFloatingText = (txt: string, x: number, y: number) =>
  k.add([
    k.text(txt, { size: 32 }),
    k.pos(x, y),
    k.anchor('center'),
    k.color(255, 255, 255),
    k.opacity(1),
    k.move(k.UP, 90),
    k.lifespan(0.5, { fade: 0.4 }),
    k.z(20)
  ]);
