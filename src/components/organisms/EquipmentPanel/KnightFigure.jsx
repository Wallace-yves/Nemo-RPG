import { WeaponGraphic } from './WeaponGraphic';
import { isTwoHanded } from './weaponTypes';

// Um lado do cavaleiro (o outro lado é este mesmo, espelhado).
// Com arma de duas mãos, o antebraço caído sai e entra a pose em PosedArm.
function Side({ showForearm }) {
  return (
    <g stroke="#8a8a8a" strokeWidth="0.8" strokeLinejoin="round">
      <path d="M23,69 L36,65 L35,87 L22,87 Z" fill="url(#nemoMetalDark)"/>
      <circle cx="28.5" cy="89" r="5" fill="url(#nemoMetal)"/>
      {showForearm && (
        <>
          <path d="M22,94 L35,94 L33,119 L23,119 Z" fill="url(#nemoMetalDark)"/>
          <path d="M22,119 L33,119 L35,132 L21,132 Z" fill="url(#nemoMetal)"/>
        </>
      )}
      <path d="M35,99 L50,99 L49,118 L31,113 Z" fill="url(#nemoMetal)"/>
      <path d="M35,131 L48,131 L47,171 L36,171 Z" fill="url(#nemoMetalDark)"/>
      <path d="M41,133 L41.5,168" stroke="#9a9a9a" strokeWidth="0.6" fill="none"/>
      <circle cx="41" cy="125" r="5.5" fill="url(#nemoMetal)"/>
      <path d="M33,171 L47,171 L49,183 L29,183 Z" fill="url(#nemoMetal)"/>
      <path d="M40,52 Q31,44 21,52 Q16,61 21,70 L37,65 Z" fill="url(#nemoMetal)"/>
      <path d="M21,52 Q16,61 21,70" fill="none" stroke="#d4af37" strokeWidth="1"/>
    </g>
  );
}

// Antebraço e mão segurando a arma de duas mãos (um lado; o outro é espelhado).
function PosedArm() {
  return (
    <>
      <path d="M25.14,94.7 L31.86,87.3 L48.36,102.3 L41.64,109.7 Z" fill="url(#nemoMetalDark)" stroke="#8a8a8a" strokeWidth="0.8" strokeLinejoin="round"/>
      <rect x="39.5" y="99.5" width="11" height="13" rx="3" fill="url(#nemoMetal)" stroke="#8a8a8a" strokeWidth="0.8"/>
      <path d="M40.5,103.5 L49.5,103.5 M40.5,106.5 L49.5,106.5 M40.5,109.5 L49.5,109.5" stroke="#9a9a9a" strokeWidth="0.5" fill="none"/>
    </>
  );
}

export function KnightFigure({ weapon1, weapon2, className }) {
  // Se alguma das armas é de duas mãos, as duas mãos ficam ocupadas
  // (vale a da Arma 1 se as duas forem).
  const twoHanded = isTwoHanded(weapon1)
    ? weapon1
    : isTwoHanded(weapon2)
      ? weapon2
      : null;

  return (
    <svg viewBox="0 -8 100 200" className={className}>
      <defs>
        <linearGradient id="nemoMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2e2e2e"/>
          <stop offset="0.45" stopColor="#6e6e6e"/>
          <stop offset="1" stopColor="#363636"/>
        </linearGradient>
        <linearGradient id="nemoMetalDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c1c1c"/>
          <stop offset="0.5" stopColor="#444"/>
          <stop offset="1" stopColor="#222"/>
        </linearGradient>
      </defs>

      {/* Sombra no chão */}
      <ellipse cx="50" cy="185" rx="28" ry="3" fill="#000" opacity="0.4" />

      {/* Lados: esquerdo e espelhado */}
      <Side showForearm={!twoHanded} />
      <g transform="translate(100 0) scale(-1 1)">
        <Side showForearm={!twoHanded} />
      </g>

      {/* Tronco, elmo e penacho */}
      <path d="M35,52 L65,52 L67,74 Q65,88 60,93 L40,93 Q35,88 33,74 Z" fill="url(#nemoMetal)" stroke="#8a8a8a" strokeWidth="1" strokeLinejoin="round"/>
      <path d="M50,54 L50,92" stroke="#9a9a9a" strokeWidth="0.6" fill="none"/>
      <path d="M50,60 L55,70 L50,82 L45,70 Z" fill="#d4af37" stroke="#8b7355" strokeWidth="0.6"/>
      <rect x="34" y="93" width="32" height="7" fill="#2a2a2a" stroke="#8a8a8a" strokeWidth="0.8"/>
      <rect x="46" y="93.5" width="8" height="6" fill="#d4af37"/>
      <path d="M42,46 L58,46 L60,53 L40,53 Z" fill="url(#nemoMetalDark)" stroke="#8a8a8a" strokeWidth="0.8"/>
      <path d="M36,36 Q35,14 50,12 Q65,14 64,36 L62,46 Q50,50 38,46 Z" fill="url(#nemoMetal)" stroke="#8a8a8a" strokeWidth="1" strokeLinejoin="round"/>
      <path d="M50,14 L50,28" stroke="#9a9a9a" strokeWidth="0.8" fill="none"/>
      <path d="M38,28 L62,28 L61,34 L39,34 Z" fill="#0a0a0a"/>
      <path d="M37,27 L63,27" stroke="#d4af37" strokeWidth="1" fill="none"/>
      <circle cx="44" cy="41" r="0.9" fill="#111"/>
      <circle cx="50" cy="41" r="0.9" fill="#111"/>
      <circle cx="56" cy="41" r="0.9" fill="#111"/>
      <path d="M41,17 C38,6 44,-3 50,-6 C56,-3 62,6 59,17 C55,12 45,12 41,17 Z" fill="#8b0000" stroke="#5a0000" strokeWidth="0.8" strokeLinejoin="round"/>
      <path d="M46,13 C45,6 47,0 50,-3 M54,13 C55,6 53,0 50,-3" stroke="#c0392b" strokeWidth="0.7" fill="none"/>

      {twoHanded ? (
        <>
          {/* Arma de duas mãos, na diagonal entre as duas mãos */}
          <g transform="translate(50 106) scale(-1 1)">
            <WeaponGraphic type={twoHanded} />
          </g>
          <PosedArm />
          <g transform="translate(100 0) scale(-1 1)">
            <PosedArm />
          </g>
        </>
      ) : (
        <>
          {/* Arma 1 = mão esquerda da tela, Arma 2 = direita */}
          {weapon1 && (
            <g transform="translate(24 126) scale(-1 1)">
              <WeaponGraphic type={weapon1} />
            </g>
          )}
          {weapon2 && (
            <g transform="translate(76 126)">
              <WeaponGraphic type={weapon2} />
            </g>
          )}
        </>
      )}
    </svg>
  );
}