import { k } from './k';
import { BEST_BUBBLES_KEY, SCENES } from './consts';
import { BG_SIZE, SPRITES } from './sprites';
import { addBubbleShape, addPanel, starPoints } from './shapes';
import { addProgressBar } from './hud';
import { initAudio, sfx } from './sfx';

const addStaticBackground = () => {
  const scale = k.height() / BG_SIZE.height;
  k.add([k.sprite(SPRITES.bg), k.pos(0, 0), k.scale(scale)]);
};

// Kids mash the jump button when they lose — ignore input for a moment
// so they don't skip the result screen by accident.
const onTapAfter = (delay: number, action: () => void) => {
  let ready = false;
  k.wait(delay, () => (ready = true));
  k.onButtonPress('jump', () => {
    if (!ready) return;
    initAudio();
    action();
  });
};

// Big round "play" button, pulsing.
const addPlayButton = (x: number, y: number) => {
  const btn = k.add([k.circle(64), k.pos(x, y), k.color(255, 200, 60), k.outline(6, k.rgb(30, 40, 70)), k.scale(1)]);
  btn.add([k.polygon([k.vec2(-20, -30), k.vec2(34, 0), k.vec2(-20, 30)]), k.color(30, 40, 70)]);
  btn.onUpdate(() => (btn.scale = k.vec2(1 + Math.sin(k.time() * 5) * 0.06)));
};

const addBubbleCount = (x: number, y: number, n: number) => {
  addBubbleShape(x - 40, y, 26, [k.anchor('center')]);
  k.add([k.text(String(n), { size: 56 }), k.pos(x, y), k.anchor('left'), k.color(30, 40, 70)]);
};

const saveBest = (bubbles: number) => {
  const best = k.getData<number>(BEST_BUBBLES_KEY, 0) ?? 0;
  if (bubbles > best) k.setData(BEST_BUBBLES_KEY, bubbles);
  return { best: Math.max(best, bubbles), isNew: bubbles > best };
};

export const addStartScene = () =>
  k.scene(SCENES.start, () => {
    addStaticBackground();
    const cx = k.width() / 2;
    const cy = k.height() / 2;

    // kaplay draws text left-to-right letter by letter, so Hebrew must be reversed.
    const title = [..."ג'ירפת ים"].reverse().join('');
    k.add([k.text(title, { size: 100, letterSpacing: -12 }), k.pos(cx + 5, 115), k.anchor('center'), k.color(30, 40, 70)]);
    k.add([k.text(title, { size: 100, letterSpacing: -12 }), k.pos(cx, 110), k.anchor('center'), k.color(255, 230, 120)]);

    // The story in one picture: giraffe → bath.
    const girafa = k.add([k.sprite(SPRITES.girafa, { flipX: true }), k.pos(cx - 220, cy + 15), k.anchor('center'), k.scale(0.87)]);
    girafa.play('run');
    k.add([k.sprite(SPRITES.bath_lg), k.pos(cx + 240, cy + 60), k.anchor('center'), k.scale(0.5)]);

    addPlayButton(cx, k.height() - 140);

    const best = k.getData<number>(BEST_BUBBLES_KEY, 0) ?? 0;
    if (best > 0) addBubbleCount(k.width() - 150, 60, best);

    onTapAfter(0.1, () => k.go(SCENES.game));
  });

export const addLoseScene = () =>
  k.scene(SCENES.lose, ({ bubbles, progress }: { bubbles: number; progress: number }) => {
    sfx.lose();
    addStaticBackground();
    const cx = k.width() / 2;

    const girafa = k.add([k.sprite(SPRITES.girafa_lg), k.pos(cx, 220), k.anchor('center'), k.scale(0.85)]);
    girafa.play('sit');

    addPanel(cx, 470, 620, 220);
    // How close did we get to the bath?
    addProgressBar(cx - 30, 420, 460, progress);
    addBubbleCount(cx, 510, bubbles);
    saveBest(bubbles);

    addPlayButton(cx, k.height() - 70);
    onTapAfter(1, () => k.go(SCENES.game));
  });

export const addWinScene = () =>
  k.scene(SCENES.win, ({ bubbles, hearts }: { bubbles: number; hearts: number }) => {
    sfx.win();
    addStaticBackground();
    const cx = k.width() / 2;

    const bath = [k.pos(cx, 280), k.anchor('center'), k.scale(0.7)];
    k.add([k.sprite(SPRITES.bath_lg), ...bath]);
    const girafa = k.add([k.sprite(SPRITES.girafa_lg), k.pos(cx, 250), k.anchor('center'), k.scale(0.68)]);
    girafa.play('sit');
    k.add([k.sprite(SPRITES.bath_front), ...bath]);

    addPanel(cx, 565, 440, 210);
    // 1–3 stars = hearts left.
    for (let i = 0; i < 3; i++) {
      const earned = i < hearts;
      const star = k.add([
        k.polygon(starPoints(46), { triangulate: true }),
        k.pos(cx - 110 + i * 110, 515),
        k.color(earned ? k.rgb(255, 210, 50) : k.rgb(150, 150, 160)),
        k.outline(5, k.rgb(30, 40, 70)),
        k.scale(0)
      ]);
      k.wait(0.3 + i * 0.25, () =>
        k.tween(0, 1, 0.35, (v) => (star.scale = k.vec2(v)), k.easings.easeOutBack)
      );
    }

    const { isNew } = saveBest(bubbles);
    addBubbleCount(cx - 10, 615, bubbles);
    if (isNew) {
      k.add([k.polygon(starPoints(22), { triangulate: true }), k.pos(cx + 120, 615), k.color(255, 210, 50), k.outline(3, k.rgb(30, 40, 70))]);
    }

    // Confetti bubbles
    k.loop(0.15, () =>
      addBubbleShape(k.rand(0, k.width()), k.height() + 30, k.rand(8, 22), [
        k.anchor('center'),
        k.move(k.UP, k.rand(120, 260)),
        k.lifespan(4)
      ])
    );

    onTapAfter(1.5, () => k.go(SCENES.start));
  });
