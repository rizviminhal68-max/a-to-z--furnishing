const palettes = {
  before: {
    wall: "#E9E1D6",
    floor: "#D6C9B9",
    base: "#C7B9A6",
    rug: "#C4B6A3",
    artFrame: "#B3A28C",
    artBg: "#DCD0BF",
    artAccent: "#C2AE94",
    artAccent2: "#B5A184",
    sofa: "#B6A790",
    sofaDark: "#9E8E78",
    cushion: "#C9BBA7",
    cushionAlt: "#BDAD97",
    leg: "#79634F",
    patch: "#D9CCBA",
    stitch: "#8A7863",
    stain: "#9D8A72",
    leaf: "#93A086",
    pot: "#B79F86",
    accent: "#C4A57F",
  },
  after: {
    wall: "#E8EEF1",
    floor: "#CFDBE0",
    base: "#BFCFD6",
    rug: "#B9C9CF",
    artFrame: "#1B3244",
    artBg: "#EFF4F6",
    artAccent: "#F4A340",
    artAccent2: "#1B3244",
    sofa: "#1B3244",
    sofaDark: "#142634",
    cushion: "#E9EEF0",
    cushionAlt: "#D7E0E5",
    leg: "#C08A48",
    patch: "#E9EEF0",
    stitch: "#142634",
    stain: "#142634",
    leaf: "#2F6B4F",
    pot: "#C08A48",
    accent: "#F4A340",
  },
};

function RoomBase({ p }) {
  return (
    <>
      <rect width="800" height="600" fill={p.wall} />
      <rect y="458" width="800" height="142" fill={p.floor} />
      <rect y="450" width="800" height="10" fill={p.base} />

      <rect x="606" y="118" width="122" height="94" rx="6" fill={p.artFrame} />
      <rect x="614" y="126" width="106" height="78" rx="3" fill={p.artBg} />
      <circle cx="648" cy="158" r="17" fill={p.artAccent} />
      <path d="M622 198 L660 160 L690 198 Z" fill={p.artAccent2} />

      <ellipse cx="400" cy="494" rx="258" ry="36" fill={p.rug} />
      <ellipse cx="400" cy="494" rx="218" ry="26" fill={p.floor} opacity="0.35" />

      <ellipse cx="94" cy="482" rx="34" ry="8" fill="#10212D" opacity="0.1" />
      <path d="M70 476 L118 476 L112 428 L76 428 Z" fill={p.pot} />
      <g fill={p.leaf}>
        <ellipse cx="94" cy="376" rx="13" ry="42" transform="rotate(-26 94 376)" />
        <ellipse cx="94" cy="366" rx="12" ry="46" transform="rotate(4 94 366)" />
        <ellipse cx="94" cy="378" rx="13" ry="38" transform="rotate(28 94 378)" />
      </g>
    </>
  );
}

function WearDetails({ p, patch, stain, tear }) {
  return (
    <g>
      <rect
        x={patch.x}
        y={patch.y}
        width={patch.w}
        height={patch.h}
        rx="6"
        fill={p.patch}
        stroke={p.stitch}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <path d={tear} stroke={p.stitch} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx={stain.x} cy={stain.y} rx={stain.rx} ry={stain.ry} fill={p.stain} opacity="0.5" />
      <g stroke={p.stitch} strokeWidth="2" strokeLinecap="round" opacity="0.45">
        <path d="M226 300 L244 300" />
        <path d="M226 310 L250 310" />
        <path d="M535 300 L553 300" />
      </g>
    </g>
  );
}

function ThreeSeater({ p, before }) {
  return (
    <>
      <ellipse cx="400" cy="470" rx="248" ry="20" fill="#10212D" opacity="0.12" />

      <rect x="186" y="252" width="428" height="130" rx="24" fill={p.sofa} />
      <rect x="204" y="270" width="130" height="88" rx="16" fill={p.cushion} />
      <rect x="336" y="270" width="130" height="88" rx="16" fill={p.cushionAlt} />
      <rect x="468" y="270" width="130" height="88" rx="16" fill={p.cushion} />

      <rect x="146" y="298" width="56" height="138" rx="20" fill={p.sofaDark} />
      <rect x="598" y="298" width="56" height="138" rx="20" fill={p.sofaDark} />

      <rect x="172" y="370" width="456" height="62" rx="18" fill={p.sofa} />
      <rect x="202" y="362" width="130" height="58" rx="14" fill={p.cushion} />
      <rect x="334" y="362" width="130" height="58" rx="14" fill={p.cushionAlt} />
      <rect x="466" y="362" width="130" height="58" rx="14" fill={p.cushion} />

      <rect x="188" y="428" width="14" height="18" rx="4" fill={p.leg} />
      <rect x="596" y="428" width="14" height="18" rx="4" fill={p.leg} />

      <g transform="rotate(-8 262 330)">
        <rect x="226" y="300" width="72" height="58" rx="12" fill={p.accent} />
      </g>

      <path d="M205 276 C240 262 290 262 326 276" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.14" />

      {before ? (
        <WearDetails
          p={p}
          patch={{ x: 352, y: 372, w: 54, h: 30 }}
          stain={{ x: 528, y: 392, rx: 24, ry: 10 }}
          tear={"M474 376 L484 384 L476 392 L488 400"}
        />
      ) : (
        <g>
          <rect x="500" y="318" width="58" height="46" rx="10" fill={p.accent} opacity="0.95" />
          <path d="M204 288 C240 278 286 278 320 288" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.2" />
        </g>
      )}
    </>
  );
}

function LShape({ p, before }) {
  return (
    <>
      <ellipse cx="400" cy="474" rx="264" ry="22" fill="#10212D" opacity="0.12" />

      <rect x="150" y="250" width="410" height="120" rx="22" fill={p.sofa} />
      <rect x="168" y="266" width="126" height="84" rx="14" fill={p.cushion} />
      <rect x="300" y="266" width="126" height="84" rx="14" fill={p.cushionAlt} />
      <rect x="432" y="266" width="110" height="84" rx="14" fill={p.cushion} />

      <rect x="128" y="290" width="50" height="140" rx="18" fill={p.sofaDark} />
      <rect x="578" y="300" width="50" height="126" rx="18" fill={p.sofaDark} />

      <rect x="150" y="362" width="440" height="60" rx="16" fill={p.sofa} />
      <rect x="452" y="362" width="180" height="116" rx="18" fill={p.sofaDark} />
      <rect x="452" y="362" width="180" height="58" rx="16" fill={p.sofa} />

      <rect x="176" y="354" width="124" height="56" rx="14" fill={p.cushion} />
      <rect x="310" y="354" width="124" height="56" rx="14" fill={p.cushionAlt} />
      <rect x="470" y="354" width="142" height="56" rx="14" fill={p.cushion} />

      <rect x="172" y="422" width="14" height="18" rx="4" fill={p.leg} />
      <rect x="470" y="478" width="14" height="18" rx="4" fill={p.leg} />
      <rect x="604" y="478" width="14" height="18" rx="4" fill={p.leg} />

      <g transform="rotate(-7 206 330)">
        <rect x="172" y="304" width="68" height="54" rx="12" fill={p.accent} />
      </g>

      {before ? (
        <WearDetails
          p={p}
          patch={{ x: 486, y: 372, w: 58, h: 30 }}
          stain={{ x: 250, y: 384, rx: 26, ry: 10 }}
          tear={"M516 398 L526 406 L518 414 L530 422"}
        />
      ) : (
        <g>
          <rect x="546" y="318" width="56" height="44" rx="10" fill={p.accent} />
          <path d="M170 284 C210 274 286 274 324 284" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.2" />
        </g>
      )}
    </>
  );
}

function Recliner({ p, before }) {
  return (
    <>
      <ellipse cx="390" cy="472" rx="232" ry="20" fill="#10212D" opacity="0.12" />

      <g transform="rotate(-6 565 435)">
        <rect x="470" y="416" width="190" height="38" rx="16" fill={p.sofaDark} />
        <rect x="478" y="422" width="174" height="10" rx="5" fill={p.cushion} opacity="0.5" />
      </g>

      <rect x="298" y="238" width="222" height="160" rx="30" fill={p.sofa} />
      <rect x="318" y="252" width="182" height="64" rx="18" fill={p.cushionAlt} />
      <rect x="318" y="322" width="182" height="44" rx="14" fill={p.cushion} opacity="0.65" />

      <rect x="254" y="306" width="44" height="120" rx="16" fill={p.sofaDark} />
      <rect x="522" y="306" width="44" height="120" rx="16" fill={p.sofaDark} />

      <rect x="276" y="350" width="266" height="80" rx="20" fill={p.sofa} />
      <rect x="312" y="356" width="194" height="56" rx="14" fill={p.cushion} />

      <rect x="300" y="428" width="14" height="18" rx="4" fill={p.leg} />
      <rect x="500" y="428" width="14" height="18" rx="4" fill={p.leg} />

      <rect x="362" y="320" width="94" height="48" rx="12" fill={p.accent} />
      <path d="M548 354 L566 386" stroke={p.sofaDark} strokeWidth="5" strokeLinecap="round" />
      <circle cx="568" cy="390" r="7" fill={p.leg} />

      {before ? (
        <WearDetails
          p={p}
          patch={{ x: 386, y: 366, w: 52, h: 28 }}
          stain={{ x: 470, y: 386, rx: 22, ry: 9 }}
          tear={"M414 350 L424 358 L416 366 L428 374"}
        />
      ) : (
        <path d="M322 342 C368 334 454 334 500 342" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.2" />
      )}
    </>
  );
}

export default function SofaScene({ variant = "three-seater", state = "before" }) {
  const before = state === "before";
  const p = before ? palettes.before : palettes.after;

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <RoomBase p={p} />
      {variant === "l-shape" ? (
        <LShape p={p} before={before} />
      ) : variant === "recliner" ? (
        <Recliner p={p} before={before} />
      ) : (
        <ThreeSeater p={p} before={before} />
      )}
    </svg>
  );
}
