/* eslint-disable @next/next/no-img-element */
"use client";

interface NewYearGarlandProps {
  top?: number;
}

const BULB_GLOWS = [
  { left: "16.5%", top: "26%", delay: 0.0 },
  { left: "21.0%", top: "36%", delay: 0.6 },
  { left: "26.5%", top: "28%", delay: 1.2 },
  { left: "32.5%", top: "38%", delay: 0.3 },
  { left: "38.5%", top: "27%", delay: 1.5 },
  { left: "44.0%", top: "37%", delay: 0.9 },
  { left: "49.5%", top: "30%", delay: 0.2 },
  { left: "55.5%", top: "38%", delay: 1.1 },
  { left: "61.5%", top: "30%", delay: 0.5 },
  { left: "67.5%", top: "38%", delay: 1.4 },
  { left: "73.5%", top: "29%", delay: 0.7 },
  { left: "79.5%", top: "38%", delay: 1.7 },
  { left: "84.5%", top: "28%", delay: 0.4 },
];

const SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  left: 2 + ((i * 43) % 96),
  top: 8 + ((i * 19) % 44),
  delay: ((i * 7) % 20) / 10,
}));

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  left: 2 + ((i * 41) % 96),
  duration: 5.5 + ((i * 7) % 5),
  delay: -((i * 11) % 9),
  color: ["#d9a32b", "#f2cf6b", "#b9bfc8", "#e8641b"][i % 4],
}));

const CSS = `
.ny-garland-wrap { position: absolute; left: 0; top: 68px; width: 100%; height: 220px; overflow: hidden; pointer-events: none; z-index: 40; }
@media (min-width: 768px) { .ny-garland-wrap { top: 108px; } }
.ny-garland-stage {
  position: relative;
  width: 100%;
  transform-origin: 50% 0%;
  animation: ny-garland-sway 5.2s ease-in-out infinite alternate;
  will-change: transform;
}
@media (max-width: 767px) {
  .ny-garland-stage {
    width: 185%;
    margin-left: -42.5%;
    -webkit-mask-image: linear-gradient(to right, transparent 26%, #000 38%, #000 62%, transparent 74%);
    mask-image: linear-gradient(to right, transparent 26%, #000 38%, #000 62%, transparent 74%);
  }
}
.ny-mobile-corner {
  display: none;
}
@media (max-width: 767px) {
  .ny-mobile-corner {
    display: block;
    position: absolute;
    top: 0;
    width: 39%;
    overflow: hidden;
    pointer-events: none;
    transform-origin: 50% 0%;
    animation: ny-garland-sway 5.2s ease-in-out infinite alternate;
    will-change: transform;
  }
  .ny-mobile-corner-left {
    left: 0;
    -webkit-mask-image: linear-gradient(to right, #000 78%, transparent 100%);
    mask-image: linear-gradient(to right, #000 78%, transparent 100%);
  }
  .ny-mobile-corner-right {
    right: 0;
    -webkit-mask-image: linear-gradient(to left, #000 78%, transparent 100%);
    mask-image: linear-gradient(to left, #000 78%, transparent 100%);
  }
  .ny-mobile-corner img {
    display: block;
    width: 474%;
    max-width: none;
    height: auto;
  }
  .ny-mobile-corner-right img {
    margin-left: -374%;
  }
}
@keyframes ny-garland-sway {
  0% { transform: translateY(0px) rotate(-0.18deg); }
  50% { transform: translateY(3px) rotate(0deg); }
  100% { transform: translateY(0px) rotate(0.18deg); }
}
.ny-bulb-glow {
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, rgba(255, 224, 130, 0.85) 0%, rgba(244, 185, 66, 0.35) 45%, rgba(244, 185, 66, 0) 75%);
  animation: ny-bulb-twinkle 2.2s ease-in-out infinite;
}
@keyframes ny-bulb-twinkle {
  0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(0.75); }
  50% { opacity: 0.95; transform: translate(-50%, -50%) scale(1.25); }
}
.ny-spark {
  position: absolute;
  color: #e8a81c;
  font-size: 13px;
  line-height: 1;
  text-shadow: 0 0 6px #ffd35c;
  animation: ny-spark 1.8s ease-in-out infinite;
}
@keyframes ny-spark {
  0%, 100% { opacity: 0; transform: scale(.3); }
  50% { opacity: 1; transform: scale(1.15) rotate(90deg); }
}
.ny-fall { position: absolute; inset: 0; overflow: hidden; }
.ny-bit { position: absolute; top: -10px; width: 5px; height: 9px; border-radius: 1px; animation: ny-fall linear infinite; }
@keyframes ny-fall {
  0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
  75% { opacity: 0.75; }
  100% { transform: translate(24px, 220px) rotate3d(1, 1, 1, 720deg); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ny-garland-stage, .ny-bulb-glow, .ny-spark { animation: none; }
  .ny-fall { display: none; }
}
`;

export default function NewYearGarland({ top }: NewYearGarlandProps) {
  return (
    <div
      aria-hidden="true"
      className="ny-garland-wrap"
      style={top !== undefined ? { top } : undefined}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ny-garland-stage">
        <img
          src="/images/new-year/garland-hd.png"
          alt=""
          style={{ display: "block", width: "100%", height: "auto" }}
        />
        {BULB_GLOWS.map((b, i) => (
          <span
            key={i}
            className="ny-bulb-glow"
            style={{ left: b.left, top: b.top, animationDelay: `${b.delay}s` }}
          />
        ))}
        {SPARKLES.map((p, i) => (
          <span
            key={i}
            className="ny-spark"
            style={{ left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${p.delay}s` }}
          >
            ✦
          </span>
        ))}
      </div>
      <div className="ny-mobile-corner ny-mobile-corner-left">
        <img src="/images/new-year/garland-hd.png" alt="" />
      </div>
      <div className="ny-mobile-corner ny-mobile-corner-right">
        <img src="/images/new-year/garland-hd.png" alt="" />
      </div>
      <div className="ny-fall">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className="ny-bit"
            style={{
              left: `${c.left}%`,
              background: c.color,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
