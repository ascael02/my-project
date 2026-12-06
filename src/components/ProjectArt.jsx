const GRID_X = Array.from({ length: 15 }, (_, idx) => (idx + 1) * 40);
const GRID_Y = Array.from({ length: 8 }, (_, idx) => (idx + 1) * 40);
const CHART_BARS = [90, 145, 115, 175, 130, 195, 160];
const NODE_COORDS = [
  [130, 195],
  [265, 135],
  [265, 255],
  [405, 135],
  [405, 255],
  [515, 195],
];
const NODE_EDGES = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [1, 4],
  [3, 5],
  [4, 5],
];

export function ProjectArt({ project }) {
  const [primary, mid, soft] = project.palette;

  return (
    <svg viewBox="0 0 640 360" fill="none" role="img" aria-label={`${project.title} preview illustration`}>
      <rect width="640" height="360" fill={soft} opacity="0.45" />

      {GRID_X.map((x) => (
        <line
          key={`gx-${x}`}
          x1={x}
          y1="0"
          x2={x}
          y2="360"
          stroke={primary}
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      ))}
      {GRID_Y.map((y) => (
        <line
          key={`gy-${y}`}
          x1="0"
          y1={y}
          x2="640"
          y2={y}
          stroke={primary}
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      ))}

      <rect
        x="56"
        y="42"
        width="528"
        height="276"
        rx="14"
        fill="#ffffff"
        fillOpacity="0.88"
        stroke={primary}
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <line x1="56" y1="78" x2="584" y2="78" stroke={primary} strokeOpacity="0.16" />

      {[80, 96, 112].map((cx, i) => (
        <circle key={cx} cx={cx} cy="60" r="4.5" fill={primary} fillOpacity={0.35 + i * 0.15} />
      ))}

      {project.artVariant === 'chart' &&
        CHART_BARS.map((h, i) => (
          <rect
            key={i}
            x={96 + i * 66}
            y={280 - h}
            width="38"
            height={h}
            rx="6"
            fill={i % 2 === 0 ? primary : mid}
            fillOpacity={i === 5 ? 0.95 : 0.72}
          />
        ))}

      {project.artVariant === 'nodes' && (
        <>
          {NODE_EDGES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={NODE_COORDS[a][0]}
              y1={NODE_COORDS[a][1]}
              x2={NODE_COORDS[b][0]}
              y2={NODE_COORDS[b][1]}
              stroke={primary}
              strokeWidth="2.5"
              strokeOpacity="0.5"
            />
          ))}
          {NODE_COORDS.map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="18"
              fill={idx === 0 || idx === 5 ? primary : mid}
              stroke="#ffffff"
              strokeWidth="3"
            />
          ))}
        </>
      )}

      {project.artVariant === 'grid' && (
        <>
          {[
            [88, 104, 140, 84, primary, 0.85],
            [248, 104, 140, 84, mid, 0.9],
            [408, 104, 144, 84, soft, 1],
            [88, 206, 224, 86, mid, 0.55],
            [332, 206, 220, 86, primary, 0.2],
          ].map(([x, y, w, h, fill, op], idx) => (
            <rect
              key={idx}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="10"
              fill={fill}
              fillOpacity={op}
              stroke={primary}
              strokeOpacity="0.25"
            />
          ))}
        </>
      )}

      {project.artVariant === 'waves' && (
        <>
          <path
            d="M84 220 C 160 120, 240 280, 320 190 C 400 100, 480 260, 556 165"
            stroke={primary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M84 250 C 170 165, 255 295, 340 215 C 425 135, 485 270, 556 195"
            stroke={mid}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 8"
          />
          {[
            [190, 198],
            [320, 190],
            [455, 182],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="8"
              fill="#ffffff"
              stroke={primary}
              strokeWidth="3.5"
            />
          ))}
        </>
      )}
    </svg>
  );
}
