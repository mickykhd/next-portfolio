"use client";

const LEAVES = [
  { left: "4%", delay: "0s", duration: "21s", size: 20, opacity: 0.3, color: "#2f6b4f" },
  { left: "11%", delay: "-8s", duration: "25s", size: 16, opacity: 0.24, color: "#5b8a6b" },
  { left: "19%", delay: "-15s", duration: "28s", size: 14, opacity: 0.2, color: "#4d7c5b" },
  { left: "32%", delay: "-6s", duration: "30s", size: 14, opacity: 0.16, color: "#688f64" },
  { left: "52%", delay: "-19s", duration: "29s", size: 15, opacity: 0.16, color: "#5b8a6b" },
  { left: "68%", delay: "-11s", duration: "27s", size: 14, opacity: 0.18, color: "#3f7054" },
  { left: "80%", delay: "-3s", duration: "23s", size: 19, opacity: 0.28, color: "#4d7c5b" },
  { left: "88%", delay: "-13s", duration: "21s", size: 16, opacity: 0.26, color: "#688f64" },
  { left: "94%", delay: "-20s", duration: "24s", size: 18, opacity: 0.28, color: "#2f6b4f" },
];

function LeafShape({
  cx,
  cy,
  rotate,
  scale = 1,
  fill = "#3f7054",
  opacity = 0.2,
}: {
  cx: number;
  cy: number;
  rotate: number;
  scale?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 0 C 9 -14, 28 -18, 46 0 C 28 18, 9 14, 0 0 Z"
        fill={fill}
        fillOpacity={opacity}
        stroke={fill}
        strokeOpacity={opacity + 0.14}
        strokeWidth="1"
      />
      <path
        d="M2 0 C 16 -1, 30 -1, 42 0"
        stroke={fill}
        strokeOpacity={opacity + 0.18}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function SprigArtwork() {
  return (
    <>
      {/* Main slender stem and two branching twigs */}
      <path
        d="M-6 -4 C 65 38, 165 102, 270 185"
        stroke="#2f5a42"
        strokeOpacity="0.32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M60 33 C 120 26, 186 30, 248 52"
        stroke="#2f5a42"
        strokeOpacity="0.26"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M72 41 C 62 112, 88 182, 148 245"
        stroke="#2f5a42"
        strokeOpacity="0.26"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Leaves along main stem */}
      <LeafShape cx={25.5} cy={14.9} rotate={-12.6} scale={0.92} fill="#2f6b4f" opacity={0.21} />
      <LeafShape cx={35.0} cy={20.8} rotate={77.7} scale={0.86} fill="#4d7c5b" opacity={0.18} />
      <LeafShape cx={80.8} cy={49.8} rotate={-9.1} scale={0.98} fill="#3f7054" opacity={0.21} />
      <LeafShape cx={102.5} cy={64.0} rotate={81.5} scale={0.9} fill="#5b8a6b" opacity={0.19} />
      <LeafShape cx={142.1} cy={90.7} rotate={-5.4} scale={0.94} fill="#2f6b4f" opacity={0.2} />
      <LeafShape cx={165.6} cy={107.0} rotate={79.2} scale={0.88} fill="#4d7c5b" opacity={0.18} />
      <LeafShape cx={207.8} cy={137.5} rotate={0.4} scale={0.88} fill="#3f7054" opacity={0.2} />
      <LeafShape cx={226.3} cy={151.3} rotate={77.0} scale={0.82} fill="#5b8a6b" opacity={0.18} />
      <LeafShape cx={270.0} cy={185.0} rotate={40.3} scale={0.86} fill="#2f6b4f" opacity={0.22} />

      {/* Leaves along upper twig */}
      <LeafShape cx={122.9} cy={29.9} rotate={-40.8} scale={0.8} fill="#5b8a6b" opacity={0.19} />
      <LeafShape cx={149.4} cy={31.3} rotate={48.7} scale={0.76} fill="#4d7c5b" opacity={0.17} />
      <LeafShape cx={183.8} cy={35.5} rotate={-28.6} scale={0.82} fill="#3f7054" opacity={0.2} />
      <LeafShape cx={206.6} cy={40.0} rotate={54.8} scale={0.76} fill="#5b8a6b" opacity={0.17} />
      <LeafShape cx={248.0} cy={52.0} rotate={23.5} scale={0.78} fill="#2f6b4f" opacity={0.21} />

      {/* Leaves along lower twig */}
      <LeafShape cx={73.4} cy={108.7} rotate={125.6} scale={0.84} fill="#4d7c5b" opacity={0.19} />
      <LeafShape cx={79.5} cy={133.6} rotate={28.8} scale={0.82} fill="#3f7054" opacity={0.19} />
      <LeafShape cx={94.4} cy={170.5} rotate={107.3} scale={0.82} fill="#5b8a6b" opacity={0.19} />
      <LeafShape cx={110.7} cy={198.5} rotate={14.6} scale={0.78} fill="#4d7c5b" opacity={0.18} />
      <LeafShape cx={148.0} cy={245.0} rotate={50.4} scale={0.78} fill="#2f6b4f" opacity={0.21} />
    </>
  );
}

export function NatureBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      {/* Top-left botanical sprig */}
      <svg
        className="canopy-branch canopy-left"
        style={{ top: "-8px", left: "-12px", bottom: "auto", right: "auto" }}
        viewBox="0 0 380 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <SprigArtwork />
      </svg>

      {/* Top-right botanical sprig */}
      <svg
        className="canopy-branch canopy-right"
        style={{ top: "-8px", right: "-12px", bottom: "auto", left: "auto" }}
        viewBox="0 0 380 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(380 0) scale(-1 1)">
          <SprigArtwork />
        </g>
      </svg>

      {/* Bottom-left botanical sprig */}
      <svg
        className="canopy-branch canopy-bottom-left"
        style={{ top: "auto", bottom: "-14px", left: "-14px", right: "auto" }}
        viewBox="0 0 380 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(0 320) scale(1 -1)">
          <SprigArtwork />
        </g>
      </svg>

      {/* Bottom-right botanical sprig */}
      <svg
        className="canopy-branch canopy-bottom-right"
        style={{ top: "auto", bottom: "-14px", right: "-14px", left: "auto" }}
        viewBox="0 0 380 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(380 320) scale(-1 -1)">
          <SprigArtwork />
        </g>
      </svg>

      {/* Delicate drifting eucalyptus leaves */}
      <div className="falling-leaves">
        {LEAVES.map((leaf, index) => (
          <svg
            key={index}
            className="drifting-leaf"
            viewBox="0 0 48 24"
            style={{
              left: leaf.left,
              width: `${leaf.size * 1.6}px`,
              height: `${leaf.size * 0.8}px`,
              animationDelay: leaf.delay,
              animationDuration: leaf.duration,
              opacity: leaf.opacity,
            }}
          >
            <path
              d="M2 12 C 11 1, 29 -1, 46 12 C 29 25, 11 23, 2 12 Z"
              fill={leaf.color}
            />
            <path
              d="M5 12 C 18 11.5, 31 11.5, 42 12"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}
