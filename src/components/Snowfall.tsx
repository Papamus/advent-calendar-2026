import type { CSSProperties } from "react";

type SnowflakeStyle = CSSProperties & {
  "--snow-x": string;
  "--snow-size": string;
  "--snow-opacity": number;
  "--snow-duration": string;
  "--snow-delay": string;
  "--snow-drift": string;
};

const snowflakes = Array.from({ length: 180 }, (_, index) => {
  const drift = 12 + ((index * 11) % 34);

  return {
    id: index,
    x: `${(index * 47 + 11) % 101}%`,
    size: `${1 + (index % 3) * 0.5}px`,
    opacity: 0.25 + (index % 5) * 0.1,
    duration: `${18 + (index % 13)}s`,
    delay: `-${(index * 7) % 29}s`,
    drift: `${index % 2 === 0 ? -drift : drift}px`,
  };
});

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => {
        const style: SnowflakeStyle = {
          "--snow-x": flake.x,
          "--snow-size": flake.size,
          "--snow-opacity": flake.opacity,
          "--snow-duration": flake.duration,
          "--snow-delay": flake.delay,
          "--snow-drift": flake.drift,
        };

        return <span className="snowflake" key={flake.id} style={style} />;
      })}
    </div>
  );
}
