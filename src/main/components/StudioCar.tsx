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
      d="M12 72 L12 54 C14 48 24 44 40 42 L54 40 C70 36 80 28 92 20 L118 14 L146 15 C156 16 164 22 172 32 L184 44 C192 50 196 58 192 66 C190 71 182 72 176 72 Z"
    />
    <path d="M36 44 C78 30 120 26 168 40" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path
      fill="url(#sc-glass)"
      stroke="#16303c"
      strokeWidth="2.2"
      strokeLinejoin="round"
      d="M90 30 L116 21 L138 22 L158 36 L110 43 L86 36 Z"
    />
    <path d="M98 26 L126 21 L116 34 L92 36 Z" fill="#f7fcff" opacity="0.55" />
    <path d="M122 24 L114 40" stroke="#16303c" strokeWidth="2" strokeLinecap="round" />
    <path d="M140 24 L152 33" stroke="#f4f7f8" strokeWidth="1.7" strokeLinecap="round" opacity="0.8" />
    <path d="M158 36 h9 l2 4 h-10 Z" fill="#eef6fa" stroke="#16303c" strokeWidth="1.5" strokeLinejoin="round" />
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
