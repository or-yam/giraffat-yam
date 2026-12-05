// Fixed virtual resolution — the canvas is letterboxed to fit any screen,
// so jump heights and object positions are the same on phone and desktop.
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export const FLOOR_HEIGHT = 48;
export const FLOOR_Y = GAME_HEIGHT - FLOOR_HEIGHT;

export const GRAVITY = 2400;
export const JUMP_FORCE = 900;
// While the jump button is held on the way up, gravity is weaker → higher jump.
export const HOLD_GRAVITY_SCALE = 0.5;
// A press slightly before landing still counts as a jump.
export const JUMP_BUFFER_SECONDS = 0.15;
export const AIRTIME_SECONDS = (2 * JUMP_FORCE) / GRAVITY;

export const SPEED = 420;
export const SPEED_BOOST = 0.4; // +40% speed by the time the bath shows up
export const RUN_SECONDS = 50; // roughly how long a run takes
export const GOAL_DISTANCE = SPEED * (1 + SPEED_BOOST / 2) * RUN_SECONDS;

// Time between spawns. Minimum leaves room to land and jump again.
export const MIN_GAP_SECONDS = AIRTIME_SECONDS + 0.55;
export const MAX_GAP_SECONDS = AIRTIME_SECONDS + 1.5;

export const HEARTS = 3;
export const INVULNERABLE_SECONDS = 1.5;

export const BG_SCROLL_RATIO = 0.4;

export const TAGS = {
  coral: 'coral',
  bath: 'bath',
  bubble: 'bubble',
  scroll: 'scroll'
} as const;

export const BEST_BUBBLES_KEY = 'best-bubbles';

export const SCENES = {
  start: 'start',
  game: 'game',
  lose: 'lose',
  win: 'win'
} as const;
