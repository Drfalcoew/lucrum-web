const StudioCar = () => (
  <svg className="studio-car" viewBox="0 0 200 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="sc-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="48%" stopColor="#e4edf2" />
        <stop offset="100%" stopColor="#b7c6d1" />
      </linearGradient>
      <linearGradient id="sc-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d5ebf6" />
        <stop offset="100%" stopColor="#6aa0b8" />
      </linearGradient>
      <mask id="sc-arches" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="100">
        <rect width="200" height="100" fill="#fff" />
        <circle cx="52" cy="71" r="18.5" fill="#000" />
        <circle cx="148" cy="71" r="18.5" fill="#000" />
      </mask>
    </defs>
    <path
      mask="url(#sc-arches)"
      fill="url(#sc-body)"
      stroke="#16303c"
      strokeWidth="2.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      d="M192 72 L192 54 C190 48 180 44 164 42 L150 40 C134 36 124 28 112 20 L86 14 L58 15 C48 16 40 22 32 32 L20 44 C12 50 8 58 12 66 C14 71 22 72 28 72 Z"
    />
    <path d="M168 44 C126 30 84 26 36 40" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path
      fill="url(#sc-glass)"
      stroke="#16303c"
      strokeWidth="2.2"
      strokeLinejoin="round"
      d="M114 30 L88 21 L66 22 L46 36 L94 43 L118 36 Z"
    />
    <path d="M106 26 L78 21 L88 34 L112 36 Z" fill="#f7fcff" opacity="0.55" />
    <path d="M82 24 L90 40" stroke="#16303c" strokeWidth="2" strokeLinecap="round" />
    <path d="M64 24 L52 33" stroke="#f4f7f8" strokeWidth="1.7" strokeLinecap="round" opacity="0.8" />
    <path d="M118 36 h9 l2 4 h-10 Z" fill="#eef6fa" stroke="#16303c" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M176 48 h12 l1 6 h-14 Z" fill="#f6e2a8" stroke="#16303c" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M16 46 h12 v7 H18 Z" fill="#c43737" stroke="#16303c" strokeWidth="1.5" strokeLinejoin="round" />
    <g className="car-wheel">
      <g transform="translate(52 71)">
        <circle r="14.2" fill="#16303c" />
        <circle r="10.4" fill="#d5dee6" />
        <circle r="8.4" fill="#f7fafc" />
        <g fill="#16303c">
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(0)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(72)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(144)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(216)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(288)" />
        </g>
        <circle r="3.3" fill="#7eb8d4" stroke="#16303c" strokeWidth="1.3" />
      </g>
    </g>
    <g className="car-wheel">
      <g transform="translate(148 71)">
        <circle r="14.2" fill="#16303c" />
        <circle r="10.4" fill="#d5dee6" />
        <circle r="8.4" fill="#f7fafc" />
        <g fill="#16303c">
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(18)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(90)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(162)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(234)" />
          <path d="M-1.7 -3.4 L-2.8 -8.6 L2.8 -8.6 L1.7 -3.4 Z" transform="rotate(306)" />
        </g>
        <circle r="3.3" fill="#7eb8d4" stroke="#16303c" strokeWidth="1.3" />
      </g>
    </g>
  </svg>
);

export default StudioCar;
