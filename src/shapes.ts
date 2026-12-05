import { CompList } from 'kaplay';
import { k } from './k';

export const heartPoints = (size: number) =>
  Array.from({ length: 28 }, (_, i) => {
    const t = (i / 28) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return k.vec2((x * size) / 32, (y * size) / 32);
  });

export const starPoints = (outer: number, inner = outer * 0.45) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    return k.vec2(Math.cos(a) * r, Math.sin(a) * r);
  });

// Big rounded panel with a dark border.
export const addPanel = (x: number, y: number, w: number, h: number) => {
  k.add([k.rect(w + 8, h + 8, { radius: 20 }), k.pos(x, y), k.anchor('center'), k.color(30, 40, 70)]);
  return k.add([k.rect(w, h, { radius: 16 }), k.pos(x, y), k.anchor('center'), k.color(255, 255, 255)]);
};

// A soap bubble with a shiny highlight.
export const addBubbleShape = <T,>(x: number, y: number, radius: number, extra: CompList<T> = []) => {
  const bubble = k.add([
    k.circle(radius),
    k.pos(x, y),
    k.color(170, 225, 255),
    k.opacity(0.6),
    k.outline(3, k.rgb(255, 255, 255)),
    k.scale(1),
    ...extra
  ]);
  bubble.add([k.circle(radius * 0.25), k.pos(-radius * 0.35, -radius * 0.35), k.color(255, 255, 255)]);
  return bubble;
};
