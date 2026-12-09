import { WeaponGraphic } from "./WeaponGraphic";
import { isTwoHanded } from "./weaponTypes";

// Um lado do cavaleiro (o outro lado é este mesmo, espelhado).
// Com arma de duas mãos, o antebraço caído sai e entra a pose em PosedArm.

function Side({ showForearm }) {
  return (
    <g stroke="#8a8a8a" strokeWidth="0.8" strokeLinejoin="round">
      {/* Braço superior */}
      <path d="M23,69 L36,65 L35,87 L22,87 Z" fill="url(#nemoMetalDark)" />
      <circle cx="28.5" cy="89" r="5" fill="url(#nemoMetal)" />

      {/* Antebraço */}
      {showForearm && (
        <>
          <path
            d="M22,94 L35,94 L33,119 L23,119 Z"
            fill="url(#nemoMetalDark)"
          />
          <path d="M22,119 L33,119 L35,132 L21,132 Z" fill="url(#nemoMetal)" />
        </>
      )}

      {/* Cotovelo e braço interno */}
      <path d="M35,99 L50,99 L49,118 L31,113 Z" fill="url(#nemoMetal)" />
      <path d="M35,131 L48,131 L47,171 L36,171 Z" fill="url(#nemoMetalDark)" />
      <path
        d="M41,133 L41.5,168"
        stroke="#9a9a9a"
        strokeWidth="0.6"
        fill="none"
      />
      <circle cx="41" cy="125" r="5.5" fill="url(#nemoMetal)" />
      <path d="M33,171 L47,171 L49,183 L29,183 Z" fill="url(#nemoMetal)" />

      {/* Ombreira original — mesmo tamanho e formato */}
      <path
        d="M40,52 Q31,44 21,52 Q16,61 21,70 L37,65 Z"
        fill="url(#nemoMetal)"
      />
      <path
        d="M21,52 Q16,61 21,70"
        fill="none"
        stroke="#d4af37"
        strokeWidth="1"
      />

      {/* Detalhes decorativos internos */}
      <path
        d="M37,53 Q29,48 23,54 Q20,60 23,66"
        fill="none"
        stroke="#b0b0b0"
        strokeWidth="0.7"
      />
      <path
        d="M35,54 Q29,51 25,56 Q23,59 26,62"
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M25,64 L29,66 L25,68"
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="54" r="1" fill="#f5d76e" />
    </g>
  );
}

// Antebraço e mão segurando a arma de duas mãos (um lado; o outro é espelhado).
function PosedArm() {
  return (
    <>
      <path
        d="M25.14,94.7 L31.86,87.3 L48.36,102.3 L41.64,109.7 Z"
        fill="url(#nemoMetalDark)"
        stroke="#8a8a8a"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <rect
        x="39.5"
        y="99.5"
        width="11"
        height="13"
        rx="3"
        fill="url(#nemoMetal)"
        stroke="#8a8a8a"
        strokeWidth="0.8"
      />
      <path
        d="M40.5,103.5 L49.5,103.5 M40.5,106.5 L49.5,106.5 M40.5,109.5 L49.5,109.5"
        stroke="#9a9a9a"
        strokeWidth="0.5"
        fill="none"
      />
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
          <stop offset="0" stopColor="#2e2e2e" />
          <stop offset="0.45" stopColor="#6e6e6e" />
          <stop offset="1" stopColor="#363636" />
        </linearGradient>
        <linearGradient id="nemoMetalDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c1c1c" />
          <stop offset="0.5" stopColor="#444" />
          <stop offset="1" stopColor="#222" />
        </linearGradient>
      </defs>

      {/* Sombra no chão */}
      <ellipse cx="50" cy="185" rx="28" ry="3" fill="#000" opacity="0.4" />

      {/* Lados: esquerdo e espelhado */}
      <Side showForearm={!twoHanded} />
      <g transform="translate(100 0) scale(-1 1)">
        <Side showForearm={!twoHanded} />
      </g>

      {/* Peitoral ornamentado */}
      <path
        d="M35,52 Q42,49 50,53 Q58,49 65,52
           L67,73 Q65,87 60,93
           L40,93 Q35,87 33,73 Z"
        fill="url(#nemoMetal)"
        stroke="#d4af37"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Contorno interno */}
      <path
        d="M37,55 Q43,53 50,56 Q57,53 63,55
           L64,73 Q62,85 58,89
           L42,89 Q38,85 36,73 Z"
        fill="none"
        stroke="#9a9a9a"
        strokeWidth="0.6"
      />

      {/* Placa central elevada */}
      <path
        d="M50,56
           Q57,61 60,68
           L57,83 Q53,88 50,89
           Q47,88 43,83 L40,68
           Q43,61 50,56 Z"
        fill="url(#nemoMetalDark)"
        stroke="#d4af37"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Brasão central */}
      <path
        d="M50,62 L56,69 L50,82 L44,69 Z"
        fill="#8b0000"
        stroke="#d4af37"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M50,64 L50,79 M47,69 L53,69"
        stroke="#f5d76e"
        strokeWidth="0.7"
        fill="none"
      />

      {/* Ornamentos laterais */}
      <path
        d="M37,61 Q43,60 44,65 Q40,67 39,72
           Q43,70 44,75"
        stroke="#d4af37"
        strokeWidth="0.9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M63,61 Q57,60 56,65 Q60,67 61,72
           Q57,70 56,75"
        stroke="#d4af37"
        strokeWidth="0.9"
        fill="none"
        strokeLinecap="round"
      />

      {/* Pequenos relevos metálicos */}
      <path
        d="M37,77 L41,84 M63,77 L59,84"
        stroke="#b0b0b0"
        strokeWidth="0.8"
        fill="none"
      />
      <circle cx="39" cy="58" r="1" fill="#d4af37" />
      <circle cx="61" cy="58" r="1" fill="#d4af37" />

      {/* Cintura ornamentada */}
      <path
        d="M34,92 Q50,96 66,92 L66,99 Q50,102 34,99 Z"
        fill="url(#nemoMetalDark)"
        stroke="#d4af37"
        strokeWidth="0.8"
      />
      <path
        d="M50,93 L54,96 L50,100 L46,96 Z"
        fill="#d4af37"
        stroke="#8b7355"
        strokeWidth="0.5"
      />

      {/* Gola da armadura */}
      <path
        d="M42,46 L58,46 L60,53
           Q50,56 40,53 Z"
        fill="url(#nemoMetalDark)"
        stroke="#d4af37"
        strokeWidth="0.8"
      />

      {/* Elmo reforçado */}
      <path
        d="M35,36 Q32,12 50,10 Q68,12 65,36
           L63,44 Q50,49 37,44 Z"
        fill="url(#nemoMetal)"
        stroke="#8a8a8a"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Relevo central da cúpula */}
      <path
        d="M50,12 Q46,23 47,38"
        stroke="#b0b0b0"
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M50,12 Q54,23 53,38"
        stroke="#292929"
        strokeWidth="0.8"
        fill="none"
      />

      {/* Proteções laterais */}
      <path
        d="M36,29 L42,31 L41,43 L38,42 Q35,37 36,29 Z"
        fill="url(#nemoMetalDark)"
        stroke="#777"
        strokeWidth="0.6"
      />
      <path
        d="M64,29 L58,31 L59,43 L62,42 Q65,37 64,29 Z"
        fill="url(#nemoMetalDark)"
        stroke="#777"
        strokeWidth="0.6"
      />

      {/* Viseira */}
      <path
        d="M37,27 L63,27 L62,35 L38,35 Z"
        fill="#080808"
        stroke="#8a8a8a"
        strokeWidth="0.7"
      />
      <path
        d="M36,26.5 Q50,29 64,26.5"
        stroke="#d4af37"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M39,34 L61,34" stroke="#d4af37" strokeWidth="0.6" fill="none" />

      {/* Respiradouros */}
      <circle cx="44" cy="40" r="0.9" fill="#111" />
      <circle cx="50" cy="41" r="0.9" fill="#111" />
      <circle cx="56" cy="40" r="0.9" fill="#111" />

      <path
        d="M41,17 C38,6 44,-3 50,-6 C56,-3 62,6 59,17 C55,12 45,12 41,17 Z"
        fill="#8b0000"
        stroke="#5a0000"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M46,13 C45,6 47,0 50,-3 M54,13 C55,6 53,0 50,-3"
        stroke="#c0392b"
        strokeWidth="0.7"
        fill="none"
      />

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
