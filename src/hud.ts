import { k } from './k';
import { HEARTS } from './consts';
import { SPRITES } from './sprites';
import { addBubbleShape, heartPoints } from './shapes';

const HUD_Z = 50;

// Progress track: giraffe icon slides toward the bath. Pure icons — no reading needed.
export const addProgressBar = (x: number, y: number, width: number, initial = 0) => {
  const h = 18;
  k.add([k.rect(width + 6, h + 6, { radius: 12 }), k.pos(x, y), k.anchor('center'), k.color(30, 40, 70), k.z(HUD_Z)]);
  k.add([k.rect(width, h, { radius: 9 }), k.pos(x, y), k.anchor('center'), k.color(255, 255, 255), k.z(HUD_Z)]);
  const fill = k.add([
    k.rect(Math.max(h, width * initial), h, { radius: 9 }),
    k.pos(x - width / 2, y),
    k.anchor('left'),
    k.color(120, 200, 255),
    k.z(HUD_Z)
  ]);
  k.add([k.sprite(SPRITES.bath), k.pos(x + width / 2 + 10, y), k.anchor('left'), k.scale(0.35), k.z(HUD_Z)]);
  const icon = k.add([
    k.sprite(SPRITES.girafa, { frame: 0, flipX: true }),
    k.pos(x - width / 2 + width * initial, y + 3),
    k.anchor('bot'),
    k.scale(0.26),
    k.z(HUD_Z + 1)
  ]);
  return (p: number) => {
    fill.width = Math.max(h, width * p);
    icon.pos.x = x - width / 2 + width * p;
  };
};

export const addHud = () => {
  // Hearts (top-left)
  const hearts = Array.from({ length: HEARTS }, (_, i) =>
    k.add([
      k.polygon(heartPoints(44), { triangulate: true }),
      k.pos(46 + i * 56, 46),
      k.color(240, 70, 90),
      k.outline(4, k.rgb(30, 40, 70)),
      k.scale(1),
      k.opacity(1),
      k.z(HUD_Z)
    ])
  );

  // Bubble counter (below hearts)
  const bubbleIcon = addBubbleShape(46, 110, 20, [k.anchor('center'), k.z(HUD_Z)]);
  const bubbleLabel = k.add([
    k.text('0', { size: 40 }),
    k.pos(78, 110),
    k.anchor('left'),
    k.color(255, 255, 255),
    k.outline(4, k.rgb(30, 40, 70)),
    k.z(HUD_Z)
  ]);

  const setProgress = addProgressBar(k.width() / 2, 40, 460);

  return {
    setHearts: (n: number) =>
      hearts.forEach((h, i) => {
        const alive = i < n;
        h.color = alive ? k.rgb(240, 70, 90) : k.rgb(120, 120, 130);
        h.opacity = alive ? 1 : 0.5;
        if (i === n) {
          h.scale = k.vec2(1.6);
          k.tween(h.scale, k.vec2(1), 0.3, (v) => (h.scale = v), k.easings.easeOutBack);
        }
      }),
    setBubbles: (n: number) => {
      bubbleLabel.text = String(n);
      bubbleIcon.scale = k.vec2(1.4);
      k.tween(bubbleIcon.scale, k.vec2(1), 0.2, (v) => (bubbleIcon.scale = v), k.easings.easeOutBack);
    },
    setProgress
  };
};
