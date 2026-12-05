import { GameObj } from 'kaplay';
import { k } from './k';
import {
  BG_SCROLL_RATIO,
  FLOOR_Y,
  GOAL_DISTANCE,
  GRAVITY,
  HEARTS,
  HOLD_GRAVITY_SCALE,
  INVULNERABLE_SECONDS,
  JUMP_BUFFER_SECONDS,
  JUMP_FORCE,
  MAX_GAP_SECONDS,
  MIN_GAP_SECONDS,
  SPEED,
  SPEED_BOOST,
  SCENES,
  TAGS
} from './consts';
import {
  addBackground,
  addDust,
  addFloatingText,
  addFloor,
  addPlayer,
  spawnBath,
  spawnBubble,
  spawnCoral,
  squash
} from './landscape';
import { addHud } from './hud';
import { sfx } from './sfx';

type Bubble = GameObj & { baseY: number; phase: number };

// Heights (in px above the floor) the bubbles sit at, tuned to the jump physics:
// LOW  → just run through it
// MID  → a normal tap jump reaches it
// HIGH → only a held (long) jump reaches it
const BUBBLE_LOW = 55;
const BUBBLE_MID = 240;
const BUBBLE_HIGH = 400;

// Spawns one pattern at the right edge. Returns a multiplier for the gap that follows.
const spawnPattern = (progress: number) => {
  const x = k.width() + 80;
  const r = k.rand(0, 1);

  // Free bubbles on the ground — easy wins.
  if (r < 0.15) {
    for (let i = 0; i < 4; i++) spawnBubble(x + i * 70, FLOOR_Y - BUBBLE_LOW);
    return 1;
  }

  // High bubbles — teaches "hold to jump higher".
  if (r < 0.3) {
    for (let i = 0; i < 3; i++) spawnBubble(x + i * 80, FLOOR_Y - BUBBLE_HIGH);
    return 1.2;
  }

  // Two small corals close together — later in the run only.
  if (progress > 0.45 && r < 0.45) {
    spawnCoral(x, 95);
    spawnCoral(x + 100, 95);
    return 1.3;
  }

  // Single coral, gets a bit taller as you go, often with a bubble arc on top.
  spawnCoral(x, k.rand(110, 125 + 25 * progress));
  if (k.rand(0, 1) < 0.55) {
    spawnBubble(x - 90, FLOOR_Y - BUBBLE_MID + 40);
    spawnBubble(x, FLOOR_Y - BUBBLE_MID);
    spawnBubble(x + 90, FLOOR_Y - BUBBLE_MID + 40);
  }
  return 1;
};

export const addGameScene = () =>
  k.scene(SCENES.game, () => {
    k.setGravity(GRAVITY);

    const bg = addBackground();
    addFloor();
    const player = addPlayer();
    const hud = addHud();

    let distance = 0;
    let bubbles = 0;
    let hearts = HEARTS;
    let invulnerable = 0;
    let jumpBuffer = 0;
    let nextSpawnAt = SPEED * 1.5;
    let bathSpawned = false;
    let ended = false;

    const progress = () => Math.min(distance / GOAL_DISTANCE, 1);
    const speed = () => SPEED * (1 + SPEED_BOOST * progress());

    const jump = () => {
      player.jump(JUMP_FORCE);
      sfx.jump();
      squash(player, 0.8, 1.25);
    };

    k.onButtonPress('jump', () => {
      if (ended) return;
      if (player.isGrounded()) jump();
      else jumpBuffer = JUMP_BUFFER_SECONDS;
    });

    player.onGround(() => {
      if (ended) return;
      squash(player, 1.25, 0.8);
      addDust(player.pos.x, FLOOR_Y);
      sfx.land();
      if (jumpBuffer > 0) {
        jumpBuffer = 0;
        jump();
      }
    });

    player.onCollide(TAGS.bubble, (b) => {
      k.destroy(b);
      bubbles++;
      hud.setBubbles(bubbles);
      sfx.pop();
      addFloatingText('+1', b.pos.x, b.pos.y - 20);
    });

    player.onCollide(TAGS.coral, () => {
      if (invulnerable > 0 || ended) return;
      hearts--;
      hud.setHearts(hearts);
      sfx.hit();
      k.shake(14);
      if (hearts <= 0) {
        ended = true;
        player.color = k.rgb(255, 120, 120);
        k.wait(0.6, () => k.go(SCENES.lose, { bubbles, progress: progress() }));
        return;
      }
      invulnerable = INVULNERABLE_SECONDS;
    });

    player.onCollide(TAGS.bath, () => {
      if (ended) return;
      ended = true;
      k.go(SCENES.win, { bubbles, hearts });
    });

    k.onUpdate(() => {
      if (ended) return;
      const dt = k.dt();
      const s = speed();

      jumpBuffer = Math.max(0, jumpBuffer - dt);
      // Holding the button while rising = floatier, higher jump.
      player.gravityScale = player.vel.y < 0 && k.isButtonDown('jump') ? HOLD_GRAVITY_SCALE : 1;

      distance += s * dt;
      bg.scroll(s * BG_SCROLL_RATIO * dt);
      hud.setProgress(progress());

      for (const o of k.get(TAGS.scroll)) {
        o.pos.x -= s * dt;
        if (o.pos.x < -250) k.destroy(o);
      }
      for (const b of k.get(TAGS.bubble) as Bubble[]) {
        b.pos.y = b.baseY + Math.sin(k.time() * 4 + b.phase) * 6;
      }

      if (invulnerable > 0) {
        invulnerable -= dt;
        player.opacity = invulnerable > 0 && Math.floor(k.time() * 12) % 2 === 0 ? 0.3 : 1;
      }

      if (bathSpawned) return;
      if (progress() >= 1) {
        bathSpawned = true;
        spawnBath(k.width() + 300);
      } else if (distance >= nextSpawnAt) {
        const gapFactor = spawnPattern(progress());
        nextSpawnAt = distance + s * k.rand(MIN_GAP_SECONDS, MAX_GAP_SECONDS) * gapFactor;
      }
    });
  });
