// Drawn covers for projects that have no image yet. Decorative only.

const covers = [
  {
    background: "#2b3fd6",
    art: (
      <>
        <circle cx="230" cy="300" r="190" fill="#ffc9dc" />
        <path d="M420 300a190 190 0 0 1 380 0Z" fill="#f2542d" />
        <rect x="420" y="300" width="380" height="190" fill="#ffd25e" />
      </>
    ),
  },
  {
    background: "#ffc9dc",
    art: (
      <g fill="#c81d4e">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={160 + i * 104} y={110 + i * 36} width="64" height={380 - i * 72} rx="32" />
        ))}
      </g>
    ),
  },
  {
    background: "#ffd25e",
    art: (
      <>
        <path d="M150 480V300a150 150 0 0 1 300 0v180Z" fill="#17594a" />
        <path d="M350 480V300a150 150 0 0 1 300 0v180Z" fill="#f2542d" />
        <path d="M350 480V300a150 150 0 0 1 50-111.800a150 150 0 0 1 50 111.800v180Z" fill="#1d1a3d" />
      </>
    ),
  },
  {
    background: "#17594a",
    art: (
      <g fill="none" stroke="#bfe3c8" strokeWidth="34">
        {[60, 130, 200, 270, 340].map((r) => (
          <circle key={r} cx="400" cy="480" r={r} />
        ))}
      </g>
    ),
  },
  {
    background: "#f2542d",
    art: (
      <>
        <path d="M140 460 400 130l260 330Z" fill="#ffd9c7" />
        <circle cx="400" cy="350" r="78" fill="#1d1a3d" />
      </>
    ),
  },
  {
    background: "#bcd4f5",
    art: (
      <>
        <rect x="170" y="120" width="220" height="220" fill="#2b3fd6" />
        <circle cx="520" cy="230" r="110" fill="#ffffff" />
        <path d="M170 360h220a220 220 0 0 1-220 130Z" fill="#ffffff" />
        <rect x="410" y="360" width="220" height="130" fill="#1d1a3d" />
      </>
    ),
  },
];

export function Cover({ index }: { index: number }) {
  const { background, art } = covers[index % covers.length];
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      style={{ background }}
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}
