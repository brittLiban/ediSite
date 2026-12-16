export default function Schematic({ index }: { index: number }) {
  const offset = index % 4;
  return (
    <svg
      className="schema"
      aria-hidden="true"
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d={"M0 " + i * 26 + "H360"}
          strokeDasharray="1 9"
          opacity=".6"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={"translate(0 " + (48 + i * 70) + ")"}>
          <path
            d={
              "M15 0H82L" +
              (128 + offset * 7) +
              " " +
              (1 - i) * 48 +
              "H230L278 0H345"
            }
          />
          <circle cx={15} r={6} fill="var(--green)" />
          <rect x="335" y="-8" width="16" height="16" fill="var(--buff)" />
        </g>
      ))}
      {[2, 1, 0].map((i) => (
        <g key={i} transform={"translate(180 " + (92 + i * 38) + ")"}>
          <path
            d="M-65 0L0 -34L65 0V15L0 49L-65 15Z"
            fill={i === offset % 3 ? "var(--buff)" : "var(--mint)"}
          />
          <path d="M-65 0L0 34L65 0M0 34V49" />
          <path d="M-36 0L0 -19L36 0L0 19Z" fill="var(--green)" />
        </g>
      ))}
    </svg>
  );
}
