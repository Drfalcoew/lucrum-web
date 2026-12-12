const spokePath = 'M-0.95 -3.4 L-1.35 -9.9 L1.35 -9.9 L0.95 -3.4 Z';

function spokes(phase: number) {
  return Array.from({ length: 10 }, (_, index) => (
    <path key={`${phase}-${index}`} d={spokePath} transform={`rotate(${phase + index * 36})`} />
  ));
}

const StudioCar = () => (
  <svg className="studio-car" viewBox="0 0 200 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="sc-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8CF0FF" />
        <stop offset="18%" stopColor="#13C2E0" />
        <stop offset="55%" stopColor="#00A8C8" />
        <stop offset="100%" stopColor="#007691" />
      </linearGradient>
      <linearGradient id="sc-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1b5c78" />
        <stop offset="45%" stopColor="#0c2e3e" />
        <stop offset="100%" stopColor="#06141c" />
      </linearGradient>
      <mask id="sc-arches" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="100">
        <rect width="200" height="100" fill="#fff" />
        <circle cx="54" cy="73.5" r="16.6" fill="#000" />
        <circle cx="152" cy="73.5" r="16.6" fill="#000" />
      </mask>
    </defs>

    <g fill="#10161a" stroke="#16303c" strokeWidth="0.65" strokeLinejoin="round">
      <path d="M14.5 69 L15.6 79.2 H20.2 V69.2 Z" />
      <path d="M22.2 69.2 L23 78.2 H27.2 V69.2 Z" />
      <path d="M29.2 69.2 L29.8 78.2 H33.6 V69.4 Z" />
    </g>

    <path d="M170 67.2 L196.4 63.6 L197.2 67.2 L180 72.4 L168 69.6 Z" fill="#10161a" stroke="#16303c" strokeWidth="1.1" strokeLinejoin="round" />
    <path d="M73 67.8 H128 L134.2 71.4 L126.4 75.4 H76.2 L70 71.6 Z" fill="#10161a" stroke="#16303c" strokeWidth="1" strokeLinejoin="round" />

    <path
      mask="url(#sc-arches)"
      fill="url(#sc-body)"
      stroke="#16303c"
      strokeWidth="2.45"
      strokeLinejoin="round"
      strokeLinecap="round"
      d="M16.5 70.8 L16.5 53.4 C16.5 49.6 21 47.6 30 47.2 L50 46 C58 44.4 64 37.2 74 28.6 C84 20 96 16.2 110 16.2 C118 16.2 124 17.6 130 21.6 C138 27.4 146 33.8 154 38.6 L176 43.6 C184 45.6 190 48.4 193.5 53.4 C196.6 58.2 195.4 64.2 189.6 67.8 L174 70.6 L16.5 70.8 Z"
    />
    <path
      mask="url(#sc-arches)"
      fill="#007691"
      opacity="0.28"
      d="M18 60.5 C48 57.5 150 58.5 188 63.5 L176 70.6 L18 70.8 Z"
    />
    <path d="M78 26 C96 17.2 118 16.6 132 22.4" fill="none" stroke="#8CF0FF" strokeWidth="1.55" strokeLinecap="round" />
    <path d="M158 39.6 C172 42.4 184 46 192 51.5" fill="none" stroke="#8CF0FF" strokeWidth="1.25" strokeLinecap="round" opacity="0.85" />

    <path d="M37.5 72.6 A16.6 16.6 0 0 1 70.5 72.6" fill="none" stroke="#16303c" strokeWidth="2.15" strokeLinecap="round" />
    <path d="M135.5 72.6 A16.6 16.6 0 0 1 168.5 72.6" fill="none" stroke="#16303c" strokeWidth="2.15" strokeLinecap="round" />

    <path
      fill="url(#sc-glass)"
      stroke="#16303c"
      strokeWidth="1.65"
      strokeLinejoin="round"
      d="M66 42.8 C78 31 94 20.6 112 18.6 C122 17.8 130 20.6 138 27.4 L146 35.2 L112 39.6 L74 44.2 Z"
    />
    <path d="M100 20.8 L92 26 L116 32.4 L128 26.2 Z" fill="#c9f7ff" opacity="0.28" />
    <path d="M120 21.6 L132 34.6" stroke="#16303c" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M126 32.2 H136.8 L138.8 36.2 H125 Z" fill="url(#sc-body)" stroke="#16303c" strokeWidth="1.15" strokeLinejoin="round" />

    <g fill="#0c1c26" stroke="#16303c" strokeWidth="0.5">
      <path d="M157.6 43.8 H166.8 L166 45.8 H157 Z" />
      <path d="M156.6 46.8 H165.2 L164.4 48.8 H156 Z" />
      <path d="M155.8 49.8 H163.4 L162.6 51.8 H155.2 Z" />
    </g>
    <path d="M118 51.2 H130.5 L129.2 60.4 H119.4 Z" fill="#0c1c26" stroke="#16303c" strokeWidth="0.95" strokeLinejoin="round" />
    <path d="M70 50.4 C77.5 48.6 85 50.2 86.6 55.8 L85 63.2 H72.6 C69.2 60.2 68.6 54 70 50.4 Z" fill="#0c1c26" stroke="#16303c" strokeWidth="1.05" strokeLinejoin="round" />
    <path d="M74 54.2 H82.8 M74.4 57.2 H82.2 M75 60.2 H81.2" stroke="#2a6074" strokeWidth="0.65" strokeLinecap="round" />

    <path d="M168 46.4 C178 44.6 188.4 46.8 191.6 51 C190 54.6 181.2 56 168.8 53.8 Z" fill="#f5fcff" stroke="#16303c" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M172.2 50 H187.4" stroke="#16303c" strokeWidth="1.05" strokeLinecap="round" />
    <path d="M173.8 48.4 H185.2" stroke="#8CF0FF" strokeWidth="0.95" strokeLinecap="round" />
    <path d="M14.4 54.6 H23.6" stroke="#d93838" strokeWidth="2.55" strokeLinecap="round" />
    <path d="M15.2 54.6 H20.4" stroke="#ff9a9a" strokeWidth="0.65" strokeLinecap="round" />

    <path d="M26 46.4 C23.6 35.5 20.6 27.2 25 19.8" fill="none" stroke="#12181c" strokeWidth="2.9" strokeLinecap="round" />
    <path d="M40 46 C37.8 35.2 36 27 38.6 19.8" fill="none" stroke="#12181c" strokeWidth="2.9" strokeLinecap="round" />
    <path d="M8.4 3.8 H13.4 V27.2 C13.4 28.3 12.6 29 11.4 29 H8.4 Z" fill="#12181c" stroke="#16303c" strokeWidth="1" strokeLinejoin="round" />
    <path d="M50.2 3.8 H55.4 V26.4 C55.4 27.6 54.4 28.4 53.1 28.4 H50.2 Z" fill="#12181c" stroke="#16303c" strokeWidth="1" strokeLinejoin="round" />
    <path d="M12.6 5.6 H50.6 C52.4 5.6 53.2 7.2 52.8 8.7 C52.2 10.6 50 11.6 47.6 11.6 H15.4 C13.4 11.6 12.2 10.2 12.6 8.6 C12.9 7 13.2 5.6 14.6 5.6 Z" fill="url(#sc-body)" stroke="#16303c" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M16.2 7.3 H47.4" stroke="#8CF0FF" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M10.8 13.4 H52.8 C54.8 13.4 55.8 15.2 55.2 17 C54.5 19.4 51.8 20.6 48.8 20.6 H14.6 C11.8 20.6 10.4 18.8 11 16.8 C11.4 15 12 13.4 13.8 13.4 Z" fill="url(#sc-body)" stroke="#16303c" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M15.2 15.4 H48.8" stroke="#8CF0FF" strokeWidth="0.95" strokeLinecap="round" />

    <g transform="translate(54 73.5)">
      <circle r="9.3" fill="#2c353c" />
      <circle r="6.4" fill="#232b31" />
      <path d="M-2.6 -8.2 C0 -9.6 4.2 -9.3 5.8 -7.6 C4.4 -6.1 1 -6 -1.8 -6.6 Z" fill="#f0c431" />
    </g>
    <g transform="translate(152 73.5)">
      <circle r="9.3" fill="#2c353c" />
      <circle r="6.4" fill="#232b31" />
      <path d="M-1.6 -8.4 C1.4 -9.7 5.2 -8.8 6.2 -7.2 C4.6 -5.9 1.2 -6 -1.2 -6.8 Z" fill="#f0c431" />
    </g>

    <g className="car-wheel">
      <g transform="translate(54 73.5)">
        <circle r="12.15" fill="none" stroke="#101418" strokeWidth="3.35" />
        <circle r="10.3" fill="none" stroke="#6a767e" strokeWidth="1.05" />
        <g fill="#141b20">{spokes(0)}</g>
        <circle r="3.55" fill="#1c242a" stroke="#c5ced4" strokeWidth="0.9" />
        <circle r="1.9" fill="#101418" />
        <circle r="0.7" fill="#e7eef2" />
      </g>
    </g>
    <g className="car-wheel">
      <g transform="translate(152 73.5)">
        <circle r="12.15" fill="none" stroke="#101418" strokeWidth="3.35" />
        <circle r="10.3" fill="none" stroke="#6a767e" strokeWidth="1.05" />
        <g fill="#141b20">{spokes(18)}</g>
        <circle r="3.55" fill="#1c242a" stroke="#c5ced4" strokeWidth="0.9" />
        <circle r="1.9" fill="#101418" />
        <circle r="0.7" fill="#e7eef2" />
      </g>
    </g>
  </svg>
);

export default StudioCar;
