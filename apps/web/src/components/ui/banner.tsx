import type { BannerDefinition, BannerMotif } from "@/data/banners";

const W = 600;
const H = 200;

function Motif({ motif, first, second }: { motif: BannerMotif; first: string; second: string }) {
  switch (motif) {
    case "reels":
      return (
        <>
          <circle cx="120" cy="70" r="62" fill={first} />
          <circle cx="250" cy="120" r="44" fill={second} />
          <circle cx="470" cy="60" r="80" fill={second} opacity="0.55" />
          <circle cx="540" cy="170" r="36" fill={first} />
        </>
      );
    case "stripes":
      return (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={i * 60}
              y="0"
              width="30"
              height={H}
              fill={i % 3 === 0 ? second : first}
              opacity={i % 3 === 0 ? 0.7 : 1}
            />
          ))}
        </>
      );
    case "frames":
      return (
        <>
          <rect x="40" y="30" width="520" height="140" fill="none" stroke={first} strokeWidth="10" />
          <rect x="90" y="60" width="420" height="80" fill="none" stroke={second} strokeWidth="6" />
          <rect x="150" y="85" width="300" height="30" fill={first} />
        </>
      );
    case "dusk":
      return (
        <>
          <circle cx="300" cy="140" r="90" fill={first} />
          <rect x="0" y="140" width={W} height="60" fill={second} />
          <rect x="0" y="125" width={W} height="6" fill={first} opacity="0.6" />
        </>
      );
    case "dots":
      return (
        <>
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 16 }, (_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={30 + col * 36}
                cy={30 + row * 36}
                r={(row + col) % 4 === 0 ? 9 : 4}
                fill={(row + col) % 4 === 0 ? first : second}
              />
            )),
          )}
        </>
      );
    case "arcs":
      return (
        <>
          <circle cx="300" cy="230" r="200" fill="none" stroke={first} strokeWidth="26" />
          <circle cx="300" cy="230" r="130" fill="none" stroke={second} strokeWidth="26" />
          <circle cx="300" cy="230" r="64" fill={first} />
        </>
      );
    case "diagonal":
      return (
        <>
          <polygon points="0,200 260,0 340,0 80,200" fill={first} />
          <polygon points="200,200 460,0 520,0 260,200" fill={second} />
          <polygon points="420,200 600,40 600,200" fill={first} opacity="0.6" />
        </>
      );
    case "blocks":
      return (
        <>
          <circle cx="110" cy="100" r="62" fill={first} />
          <rect x="220" y="40" width="130" height="130" fill={second} />
          <polygon points="400,170 480,30 560,170" fill={first} />
        </>
      );
  }
}

/**
 * Draws one banner from the curated library as inline SVG.
 * It scales to its container and crops from the centre, so the same banner suits a phone header,
 * a desktop profile and, later, a club page.
 */
export function Banner({ banner, className }: { banner: BannerDefinition; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${banner.name} banner`}
      className={className}
    >
      <rect width={W} height={H} fill={banner.base} />
      <Motif motif={banner.motif} first={banner.first} second={banner.second} />
    </svg>
  );
}
