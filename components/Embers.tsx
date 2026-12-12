// Small sparks rising from the charcoal in the hero photo. Positions are fixed so every build matches.
// [left %, start height %, size px, seconds, delay seconds, sideways drift px]
const sparks = [
  [18, 20, 4, 4.6, 0.0, 18], [27, 14, 3, 5.4, 1.9, -14], [34, 24, 5, 4.2, 3.1, 10], [41, 17, 3, 6.0, 0.8, -20],
  [47, 27, 4, 5.0, 2.4, 16], [53, 15, 5, 4.4, 4.0, -8], [58, 23, 3, 5.8, 1.2, 22], [64, 18, 4, 4.8, 3.5, -16],
  [70, 26, 3, 5.2, 0.4, 12], [76, 16, 4, 6.2, 2.8, -12], [83, 22, 3, 4.5, 1.5, 14], [38, 12, 3, 5.6, 4.6, 8],
];

export default function Embers() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [container-type:size]">
      {sparks.map(([left, bottom, size, duration, delay, drift], i) => (
        <span
          key={i}
          className="ember"
          style={{ left: `${left}%`, bottom: `${bottom}%`, width: size * 1.6, height: size * 1.6, animationDuration: `${duration}s`, animationDelay: `${delay}s`, "--drift": `${drift}px` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
