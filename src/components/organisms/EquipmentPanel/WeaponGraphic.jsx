
export function WeaponGraphic({ type }) {
  switch (type) {
    case 'espada':
      return (
        <g transform="rotate(25)">
          <path d="M-3.2,-11 L-2.6,-57 L0,-67 L2.6,-57 L3.2,-11 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-11 L0,-67 L2.6,-57 L3.2,-11 Z" fill="#9aa1a9" />
          <path d="M0,-15 L0,-56" stroke="#6b7078" strokeWidth="0.7" fill="none" />
          <path d="M-1.7,-14 L-1.4,-55" stroke="#ffffff" strokeWidth="0.5" opacity="0.75" fill="none" />
          <path d="M-10,-8.6 Q-9.5,-12.6 -4,-12.2 L4,-12.2 Q9.5,-12.6 10,-8.6 Q5,-9.8 0,-9.8 Q-5,-9.8 -10,-8.6 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-1.8" y="-9.4" width="3.6" height="12" rx="1" fill="#4a3322" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-1.8,-8 L1.8,-6.2 M-1.8,-5 L1.8,-3.2 M-1.8,-2 L1.8,-0.2" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
          <circle cx="0" cy="4.8" r="2.7" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <circle cx="0" cy="4.8" r="1" fill="#8b0000" />
        </g>
      );
    case 'rapieira':
      return (
        <g transform="rotate(25)">
          <path
            d="M-1.5,-13 L-1.1,-78 L0,-91 L1.1,-78 L1.5,-13 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.5" strokeLinejoin="round"/>
          <path d="M0,-13 L0,-91 L1.1,-78 L1.5,-13 Z" fill="#9aa1a9" />
          <path d="M-0.5,-18 L-0.4,-79" stroke="#ffffff" strokeWidth="0.5" opacity="0.8" />
          <path d="M-12,-13 Q-15,-8 -12,-3 Q-8,2 -2,0 L-2,-5 Q-8,-4 -9,-9 L-3,-12 Z" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12,-13 Q15,-8 12,-3 Q8,2 2,0 L2,-5 Q8,-4 9,-9 L3,-12 Z" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
          <path d="M-12,-13 Q0,-17 12,-13" fill="none" stroke="#8b7355" strokeWidth="1.2" />
          <rect x="-1.8" y="-10" width="3.6" height="13" rx="1" fill="#4a3322" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-1.8,-7 L1.8,-5 M-1.8,-3 L1.8,-1 M-1.8,1 L1.8,3" stroke="#8a6a4a" strokeWidth="0.5" />
          <circle cx="0" cy="6" r="2.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.5" />
          <circle cx="0" cy="6" r="1" fill="#8b0000" />
        </g>
      );
    case 'adaga':
      return (
        <g transform="rotate(120)">
          <path d="M-2.7,-10 L-2.2,-28 L0,-36 L2.2,-28 L2.7,-10 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-10 L0,-36 L2.2,-28 L2.7,-10 Z" fill="#9aa1a9" />
          <path d="M0,-13 L0,-28" stroke="#6b7078" strokeWidth="0.5" fill="none" />
          <path d="M-6.8,-9.2 Q-6.2,-12.4 -2.6,-12.2 L2.6,-12.2 Q6.2,-12.4 6.8,-9.2 Q3,-10.2 0,-10.2 Q-3,-10.2 -6.8,-9.2 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-1.6" y="-9.6" width="3.2" height="10.4" rx="1" fill="#4a3322" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-1.6,-8.5 L1.6,-6.7 M-1.6,-5.5 L1.6,-3.7 M-1.6,-2.5 L1.6,-0.7" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
          <circle cx="0" cy="3" r="2.1" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
        </g>
      );
    case 'machado':
      return (
        <g transform="rotate(22)">
          <rect x="-1.6" y="-52" width="3.2" height="68" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,16 L0,21 L1.6,16 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.6,-49 L5,-51 Q20,-52 19,-38 Q19,-27 13,-20 L10,-24 Q14,-32 6,-34 L1.6,-34 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.6,-41.5 L13,-41.5 Q19,-41 19,-38 Q19,-27 13,-20 L10,-24 Q14,-32 6,-34 L1.6,-34 Z" fill="#9aa1a9" />
          <path d="M5,-51 Q20,-52 19,-38 Q19,-27 13,-20" stroke="#ffffff" strokeWidth="0.6" opacity="0.8" fill="none" />
          <circle cx="4" cy="-44.5" r="0.9" fill="#5c6168" />
          <circle cx="4" cy="-38.5" r="0.9" fill="#5c6168" />
          <rect x="-2.3" y="-53" width="4.6" height="2.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'martelo':
      return (
        <g transform="rotate(22)">
          <rect x="-1.6" y="-48" width="3.2" height="64" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,16 L0,21 L1.6,16 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-6,-54 L-17,-51 L-6,-48 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-6" y="-58" width="12" height="14" rx="1.5" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-6" y="-51" width="12" height="7" fill="#9aa1a9" />
          <path d="M6,-59.5 L11.5,-59.5 L11.5,-42.5 L6,-42.5 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M6,-51 L11.5,-51 L11.5,-42.5 L6,-42.5 Z" fill="#9aa1a9" />
          <rect x="-6" y="-48.6" width="12" height="1.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.3" y="-45" width="4.6" height="2.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
      case 'maca':
      return (
        <g transform="rotate(22)">
          <rect x="-1.6" y="-46" width="3.2" height="62" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,16 L0,21 L1.6,16 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M5.96,-49.33 L9.98,-45.87 L4.69,-46.26 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M3.74,-45.31 L4.13,-40.02 L0.67,-44.04 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-0.67,-44.04 L-4.13,-40.02 L-3.74,-45.31 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-4.69,-46.26 L-9.98,-45.87 L-5.96,-49.33 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-5.96,-50.67 L-9.98,-54.13 L-4.69,-53.74 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-3.74,-54.69 L-4.13,-59.98 L-0.67,-55.96 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0.67,-55.96 L4.13,-59.98 L3.74,-54.69 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M4.69,-53.74 L9.98,-54.13 L5.96,-50.67 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <circle cx="0" cy="-50" r="6.5" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-56.5 A6.5,6.5 0 0 1 0,-43.5 Z" fill="#9aa1a9" />
          <path d="M-5.6,-52.5 Q-3,-56 0,-56" stroke="#ffffff" strokeWidth="0.6" opacity="0.8" fill="none" />
          <rect x="-3.2" y="-44.6" width="6.4" height="2.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'lanca':
      return (
        <g transform="rotate(14)">
          <rect x="-1.6" y="-104" width="3.2" height="154" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,50 L0,57 L1.6,50 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-127 Q6.8,-113 4.8,-101 L0,-104 L-4.8,-101 Q-6.8,-113 0,-127 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-127 Q6.8,-113 4.8,-101 L0,-104 Z" fill="#9aa1a9" />
          <path d="M0,-124 L0,-105" stroke="#6b7078" strokeWidth="0.5" fill="none" />
          <path d="M-6.5,-100.6 L6.5,-100.6 L4.4,-97.8 L-4.4,-97.8 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <path d="M1.6,-95 Q9,-96.5 13.5,-90 Q8,-91 1.6,-86 Z" fill="#a01818" stroke="#5a0000" strokeWidth="0.4" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'arco':
      return (
        <g transform="rotate(10)">
          <path d="M-1,-46 Q19,0 -1,46" fill="none" stroke="#3a2412" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M-1,-46 Q19,0 -1,46" fill="none" stroke="#a0703a" strokeWidth="2.7" strokeLinecap="round" />
          <path d="M-1,-46 Q19,0 -1,46" fill="none" stroke="#d0a066" strokeWidth="0.7" strokeLinecap="round" opacity="0.8" />
          <path d="M-1,-46 L-1,46" stroke="#e8e8e8" strokeWidth="0.6" fill="none" />
          <circle cx="-1" cy="-46" r="1.5" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <circle cx="-1" cy="46" r="1.5" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.6" y="-6" width="5.2" height="12" rx="1.4" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.6,-5.5 L2.6,-3.7 M-2.6,-2.5 L2.6,-0.7 M-2.6,0.5 L2.6,2.3 M-2.6,3.5 L2.6,5.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'besta':
      return (
        <g transform="rotate(160)">
          <path d="M-2,-36 L2,-36 L2.6,12 L-2.6,12 Z" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1,-36 L-1,12" stroke="#b07a3e" strokeWidth="0.5" fill="none" />
          <path d="M-17,-25 Q0,-38 17,-25" fill="none" stroke="#2e3338" strokeWidth="4" strokeLinecap="round" />
          <path d="M-17,-25 Q0,-38 17,-25" fill="none" stroke="#9aa1a9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-17,-25 L0,-9 L17,-25" fill="none" stroke="#e8e8e8" strokeWidth="0.7" />
          <path d="M0,-9 L0,-41" stroke="#cfa56a" strokeWidth="1.2" />
          <path d="M0,-46 L-2.2,-41 L2.2,-41 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <ellipse cx="0" cy="-36.5" rx="3.6" ry="2.4" fill="none" stroke="#5c6168" strokeWidth="1" />
          <rect x="-2.6" y="-10.8" width="5.2" height="3.4" rx="1" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <path d="M-1,-1 L-1,4 M1,-1 L1,4" stroke="#5c6168" strokeWidth="0.9" />
          <path d="M-2.4,2 L2.4,3.8 M-2.4,5 L2.4,6.8 M-2.4,8 L2.4,9.8" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'cajado':
      return (
        <g transform="rotate(14)">
          <rect x="-1.6" y="-84" width="3.2" height="128" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,44 L0,51 L1.6,44 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-2.3" y="-70" width="4.6" height="1.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.3" y="-58" width="4.6" height="1.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.3" y="-46" width="4.6" height="1.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <circle cx="0" cy="-92" r="10" fill="#b388ff" opacity="0.18" />
          <path d="M-4.5,-86 L4.5,-86 L2.8,-80 L-2.8,-80 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <path d="M-5,-86 Q-8,-93 -4.5,-98" stroke="#d4af37" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M5,-86 Q8,-93 4.5,-98" stroke="#d4af37" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="0" cy="-92" r="5.6" fill="#6a1fb0" stroke="#d4af37" strokeWidth="1.1" />
          <circle cx="-1.7" cy="-93.6" r="1.6" fill="#d9b8ff" opacity="0.9" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'foice':
      return (
        <g transform="rotate(8)">
          <rect x="-1.6" y="-88" width="3.2" height="124" rx="1.2" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.6,36 L0,42 L1.6,36 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.6,-88 Q14,-98 24,-86 Q28,-79 27,-68 Q22,-79 13,-80 Q7,-80 1.6,-77 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.6,-82.5 Q8,-84 15,-82 Q22,-80 27,-68 Q22,-79 13,-80 Q7,-80 1.6,-77 Z" fill="#9aa1a9" />
          <path d="M1.6,-88 Q14,-98 24,-86 Q28,-79 27,-68" stroke="#ffffff" strokeWidth="0.6" opacity="0.8" fill="none" />
          <rect x="-2.3" y="-89" width="4.6" height="2.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.4" y="-30" width="4.8" height="2" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.1" y="-6" width="4.2" height="9" rx="0.8" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.1,-5.5 L2.1,-3.7 M-2.1,-2.5 L2.1,-0.7 M-2.1,0.5 L2.1,2.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
      case 'montante':
      return (
        <g transform="rotate(180)">
          <path d="M-4,-12 L-3.4,-82 L0,-93 L3.4,-82 L4,-12 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-12 L0,-93 L3.4,-82 L4,-12 Z" fill="#9aa1a9" />
          <path d="M0,-18 L0,-80" stroke="#6b7078" strokeWidth="0.8" fill="none" />
          <path d="M-2.2,-17 L-1.8,-79" stroke="#ffffff" strokeWidth="0.6" opacity="0.75" fill="none" />
          <path d="M-14,-8.8 Q-13,-14.4 -5,-13.8 L5,-13.8 Q13,-14.4 14,-8.8 Q7,-10.6 0,-10.6 Q-7,-10.6 -14,-8.8 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.3" y="-10.4" width="4.6" height="27" rx="1.2" fill="#4a3322" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.3,-9 L2.3,-7.2 M-2.3,-6 L2.3,-4.2 M-2.3,-3 L2.3,-1.2 M-2.3,0 L2.3,1.8 M-2.3,3 L2.3,4.8 M-2.3,6 L2.3,7.8 M-2.3,9 L2.3,10.8 M-2.3,12 L2.3,13.8" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
          <circle cx="0" cy="19" r="3.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <circle cx="0" cy="19" r="1.3" fill="#8b0000" />
        </g>
      );
    case 'machadao':
      return (
        <g transform="rotate(17)">
          <rect x="-1.9" y="-72" width="3.8" height="132" rx="1.4" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.9,60 L0,67 L1.9,60 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M-1.9,-72 L0,-82 L1.9,-72 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.9,-69 L6,-72 Q31,-75 29,-52 Q29,-33 18,-23 L14,-29 Q21,-42 8,-46 L1.9,-46 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.9,-58.5 L18,-58.5 Q29,-56 29,-52 Q29,-33 18,-23 L14,-29 Q21,-42 8,-46 L1.9,-46 Z" fill="#9aa1a9" />
          <path d="M6,-72 Q31,-75 29,-52 Q29,-33 18,-23" stroke="#ffffff" strokeWidth="0.7" opacity="0.8" fill="none" />
          <path d="M-1.9,-64 L-11,-61 L-1.9,-57 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <circle cx="5" cy="-62" r="1.1" fill="#5c6168" />
          <circle cx="5" cy="-54" r="1.1" fill="#5c6168" />
          <rect x="-2.8" y="-70" width="5.6" height="2.6" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.8" y="-46" width="5.6" height="2.6" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.5" y="-10" width="5" height="20" rx="1" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.5,-9.5 L2.5,-7.7 M-2.5,-6.5 L2.5,-4.7 M-2.5,-3.5 L2.5,-1.7 M-2.5,-0.5 L2.5,1.3 M-2.5,2.5 L2.5,4.3 M-2.5,5.5 L2.5,7.3 M-2.5,8.5 L2.5,10.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'malho':
      return (
        <g transform="rotate(17)">
          <rect x="-1.9" y="-52" width="3.8" height="112" rx="1.4" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.9,60 L0,67 L1.9,60 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-12.5" y="-74" width="25" height="22" rx="2.5" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-12.5" y="-63" width="25" height="11" rx="0" fill="#9aa1a9" />
          <rect x="-12.5" y="-74" width="6" height="22" rx="2" fill="#6b7078" stroke="#5c6168" strokeWidth="0.6" />
          <rect x="6.5" y="-74" width="6" height="22" rx="2" fill="#6b7078" stroke="#5c6168" strokeWidth="0.6" />
          <rect x="-6.6" y="-65" width="13.2" height="2.4" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <path d="M-6,-72 L6,-72" stroke="#ffffff" strokeWidth="0.7" opacity="0.8" fill="none" />
          <rect x="-2.8" y="-53" width="5.6" height="2.8" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-2.5" y="-10" width="5" height="20" rx="1" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.5,-9.5 L2.5,-7.7 M-2.5,-6.5 L2.5,-4.7 M-2.5,-3.5 L2.5,-1.7 M-2.5,-0.5 L2.5,1.3 M-2.5,2.5 L2.5,4.3 M-2.5,5.5 L2.5,7.3 M-2.5,8.5 L2.5,10.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'alabarda':
      return (
        <g transform="rotate(15)">
          <rect x="-1.9" y="-86" width="3.8" height="146" rx="1.4" fill="#8a5a2b" stroke="#3a2412" strokeWidth="0.5" />
          <path d="M-1.9,60 L0,67 L1.9,60 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-112 Q5.6,-100 4,-87 L0,-90 L-4,-87 Q-5.6,-100 0,-112 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M0,-112 Q5.6,-100 4,-87 L0,-90 Z" fill="#9aa1a9" />
          <path d="M1.9,-93 Q13,-97 24,-93 Q29,-82 21,-71 Q13,-77 1.9,-79 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M1.9,-84 Q11,-85 25,-84 Q26,-76 21,-71 Q13,-77 1.9,-79 Z" fill="#9aa1a9" />
          <path d="M1.9,-93 Q13,-97 24,-93 Q29,-82 21,-71" stroke="#ffffff" strokeWidth="0.7" opacity="0.8" fill="none" />
          <path d="M-1.9,-86 L-13,-82 L-9,-78.5 L-1.9,-80 Z" fill="#dfe3e8" stroke="#5c6168" strokeWidth="0.6" strokeLinejoin="round" />
          <rect x="-3" y="-90" width="6" height="2.6" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <rect x="-3" y="-78" width="6" height="2.6" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
          <path d="M-1.9,-70 Q-10,-69 -12,-62 Q-7,-65 -1.9,-63 Z" fill="#a01818" stroke="#5a0000" strokeWidth="0.4" />
          <rect x="-2.5" y="-10" width="5" height="20" rx="1" fill="#5a3a1a" stroke="#2a1a10" strokeWidth="0.4" />
          <path d="M-2.5,-9.5 L2.5,-7.7 M-2.5,-6.5 L2.5,-4.7 M-2.5,-3.5 L2.5,-1.7 M-2.5,-0.5 L2.5,1.3 M-2.5,2.5 L2.5,4.3 M-2.5,5.5 L2.5,7.3 M-2.5,8.5 L2.5,10.3" stroke="#8a6a4a" strokeWidth="0.5" fill="none" />
        </g>
      );
    case 'escudo':
      return (
        <g>
          <path d="M-11,-30 L11,-30 L11,-14 Q11,2 0,9 Q-11,2 -11,-14 Z" fill="url(#nemoMetal)" stroke="#d4af37" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M0,-27 L0,5 M-8,-18 L8,-18" stroke="#8b7355" strokeWidth="1.2" fill="none" />
          <circle cx="0" cy="-14" r="3.2" fill="#d4af37" stroke="#8b7355" strokeWidth="0.4" />
        </g>
      );

    
    case 'escudo_redondo':
      return (
        <g>
          <circle cx="0" cy="-12" r="15" fill="#704522" stroke="#3a2412" strokeWidth="1.2" />
          <circle cx="0" cy="-12" r="12.8" fill="#9b693b" stroke="#d4af37" strokeWidth="1" />
          <path d="M-7,-23 L-7,-1 M0,-24 L0,0 M7,-23 L7,-1" stroke="#5a351c" strokeWidth="1" opacity="0.8" />
          <circle cx="0" cy="-12" r="4.5" fill="#9aa1a9" stroke="#5c6168" strokeWidth="0.8" />
          <circle cx="0" cy="-12" r="2" fill="#d4af37" stroke="#8b7355" strokeWidth="0.5" />
          <circle cx="0" cy="-12" r="13.8" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        </g>
      );

    case 'escudo_pipa':
      return (
        <g>
          <path d="M-13,-29 L13,-29 L12,0 Q8,8 0,13 Q-8,8 -12,0 Z" fill="#704522" stroke="#3a2412" strokeWidth="1" strokeLinejoin="round" />
          <path d="M-11,-27 L11,-27 L10,-1 Q7,6 0,10 Q-7,6 -10,-1 Z" fill="#9aa1a9" stroke="#d4af37" strokeWidth="1" strokeLinejoin="round" />
          <path d="M0,-25 L0,8 M-9,-15 L9,-15" stroke="#5c6168" strokeWidth="1" />
          <path d="M0,-23 L7,-15 L0,-7 L-7,-15 Z" fill="#8b0000" stroke="#d4af37" strokeWidth="0.7" />
        </g>
      );

    case 'escudo_torre':
      return (
        <g transform="scale(1.8)">
          <path d="M-13,-30 Q-13,-32 -10,-32 L10,-32 Q13,-32 13,-30 L13,5 Q0,12 -13,5 Z" fill="#704522" stroke="#3a2412" strokeWidth="1" strokeLinejoin="round" />
          <path d="M-10,-29 L10,-29 L10,3 Q0,9 -10,3 Z" fill="#9aa1a9" stroke="#d4af37" strokeWidth="1" />
          <path d="M-6,-27 L-6,5 M6,-27 L6,5" stroke="#5c6168" strokeWidth="0.8" />
          <path d="M0,-25 L7,-17 L0,-9 L-7,-17 Z" fill="#8b0000" stroke="#d4af37" strokeWidth="0.8" />
          <circle cx="0" cy="-17" r="2" fill="#d4af37" />
        </g>
      );

    case 'broquel':
      return (
        <g transform="scale(1.4)">
          <circle cx="0" cy="-12" r="10" fill="#704522" stroke="#3a2412" strokeWidth="1" />
          <circle cx="0" cy="-12" r="8.2" fill="#9aa1a9" stroke="#d4af37" strokeWidth="1" />
          <circle cx="0" cy="-12" r="4.5" fill="#6b7078" stroke="#5c6168" strokeWidth="0.8" />
          <circle cx="0" cy="-12" r="2" fill="#d4af37" />
          <path d="M0,-20 L0,-4 M-8,-12 L8,-12" stroke="#dfe3e8" strokeWidth="0.6" opacity="0.7" />
        </g>
      );


    default:
      return null;
  }
}