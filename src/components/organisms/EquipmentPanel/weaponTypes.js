
const WEAPON_KEYWORDS = {
  montante: ['montante', 'claymore', 'espadao', 'zweihander', 'espada de duas maos', 'espada grande'],
  machadao: ['machadao', 'machado grande', 'machado gigante', 'machado de guerra', 'machado de duas maos'],
  malho: ['malho', 'maul', 'marreta', 'martelo grande', 'martelo gigante', 'martelo de duas maos'],
  alabarda: ['alabarda', 'glaive'],
  espada: ['espada', 'gladio', 'sabre', 'cimitarra', 'katana', 'florete'],
  rapieira: ['rapieira', 'rapier'],
  adaga: ['adaga', 'punhal', 'faca', 'estilete', 'canivete'],
  machado: ['machado', 'machadinha'],
  martelo: ['martelo'],
  maca: ['maca', 'clava', 'mangual', 'porrete'],
  lanca: ['lanca', 'pique', 'tridente', 'azagaia'],
  arco: ['arco'],
  besta: ['besta', 'balestra', 'cruzarco'],
  cajado: ['cajado', 'bastao', 'varinha', 'cetro', 'baculo'],
  foice: ['foice', 'gadanha', 'segadeira'],
  escudo: ['escudo', 'broquel', 'egide', 'rodela', 'targe'],
};

// Armas que ocupam as duas mãos.
const TWO_HANDED = ['montante', 'machadao', 'malho', 'alabarda'];

export function isTwoHanded(type) {
  return TWO_HANDED.includes(type);
}

const normalize = (text) =>
  (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');


export function detectWeaponType(text) {
  const clean = normalize(text);
  if (!clean.trim()) return null;

  let found = null;
  let foundIndex = Infinity;

  for (const [type, words] of Object.entries(WEAPON_KEYWORDS)) {
    for (const word of words) {
      
      const match = new RegExp(`\\b${word}[a-z]{0,3}\\b`).exec(clean);
      if (match && match.index < foundIndex) {
        found = type;
        foundIndex = match.index;
      }
    }
  }

  return found;
}