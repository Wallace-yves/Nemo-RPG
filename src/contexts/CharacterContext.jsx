import { createContext, useContext, useState, useEffect } from 'react';
import { MAX_MANEUVERS } from '../constants/weapons';

const CharacterContext = createContext();

const STORE_KEY = 'nemo_characters';
const LEGACY_KEY = 'nemo_character';

// Perícias que podem ser compradas várias vezes (cada uma com sua especialidade)
const MULTI_SKILLS = ['linguagem', 'maestria', 'pilotagem', 'oficio', 'performance'];

const newId = () => crypto.randomUUID();

const getDefaultState = () => ({
  name: '',
  archetype: '',
  species: '',
  vocation: '',
  level: 1,
  glory: 0,
  attributes: { forca: 0, agilidade: 0, mente: 0, espirito: 0, carisma: 0 },
  vitals: {
    resistenciaCurrent: 15, resistenciaMax: 15,
    vitalidadeCurrent: 3, vitalidadeMax: 3,
    paladioCurrent: 0, paladioMax: 0,
    vidaExtraCurrent: 0, vidaExtraMax: 0,
    soproCurrent: 3, soproMax: 3,
    estaminaCurrent: 5, estaminaMax: 5,
    mortes: 0,
    defesaVest: 0, defesaAcc: 0, defesaEx: 0,
    presencaMod: 0,
  },
  skills: {
    arcanismo: '',
    atletismo: '',
    briga: '',
    ciencias: '',
    enganacao: '',
    fantasia: '',
    furtividade: '',
    historia: '',
    intimidacao: '',
    investigacao: '',
    linguagem: [],
    maestria: [],
    montaria: '',
    percepcao: '',
    perseveranca: '',
    pilotagem: [],
    reflexos: '',
    sagacidade: '',
    sobrevivencia: '',
    sintese: '',
    oficio: [],
    performance: [],
  },
  equipment: {
    vestimenta: '',
    acessorio1: '',
    acessorio2: '',
    arma1: '',
    arma2: '',
  },
  saves: { negatividade: 0, imobilizacao: 0, explosao: 0, feiticaria: 0 },
  resistances: { immunity: [], protection: [], weakness: [] },
  weapons: [],
  money: '',
  inventory: [],
  notes: { history: '', appearance: '', allies: '', campaign: '' },
  customAbilities: [],
});


const normalizeMultiSkill = (value) => {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && (value.rank || value.specialty)) {
    return [{
      id: newId(),
      rank: value.rank || '',
      specialty: value.specialty || '',
    }];
  }
  return [];
};

// Garante que cada arma tenha a lista de manobras e respeita o limite
const normalizeWeapons = (weapons) =>
  Array.isArray(weapons)
    ? weapons.map((weapon) => ({
        ...weapon,
        maneuvers: Array.isArray(weapon.maneuvers)
          ? weapon.maneuvers.slice(0, MAX_MANEUVERS)
          : [],
      }))
    : [];

const normalizeList = (list) => (Array.isArray(list) ? list : []);


const mergeWithDefaults = (saved) => {
  const defaults = getDefaultState();
  const skills = { ...defaults.skills, ...saved.skills };
  MULTI_SKILLS.forEach((key) => {
    skills[key] = normalizeMultiSkill(skills[key]);
  });

  return {
    ...defaults,
    ...saved,
    attributes: { ...defaults.attributes, ...saved.attributes },
    vitals: { ...defaults.vitals, ...saved.vitals },
    skills,
    equipment: { ...defaults.equipment, ...saved.equipment },
    saves: { ...defaults.saves, ...saved.saves },
    resistances: {
      immunity: normalizeList(saved.resistances?.immunity),
      protection: normalizeList(saved.resistances?.protection),
      weakness: normalizeList(saved.resistances?.weakness),
    },
    weapons: normalizeWeapons(saved.weapons),
    inventory: normalizeList(saved.inventory),
    notes: { ...defaults.notes, ...saved.notes },
    customAbilities: normalizeList(saved.customAbilities),
  };
};

const isObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const createBlankStore = () => {
  const blank = { ...getDefaultState(), id: newId() };
  return { activeId: blank.id, characters: [blank] };
};


const getInitialStore = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isObject(parsed) && Array.isArray(parsed.characters)) {
        const characters = parsed.characters.filter(isObject).map((c) => ({
          ...mergeWithDefaults(c),
          id: c.id || newId(),
        }));
        if (characters.length > 0) {
          const activeId = characters.some((c) => c.id === parsed.activeId)
            ? parsed.activeId
            : characters[0].id;
          return { activeId, characters };
        }
      }
    }

    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (isObject(parsed)) {
        const migrated = { ...mergeWithDefaults(parsed), id: newId() };
        return { activeId: migrated.id, characters: [migrated] };
      }
    }
  } catch (error) {
    console.warn('Não foi possível ler as fichas salvas, usando ficha nova.', error);
  }
  return createBlankStore();
};

const nextCopyName = (name, existingNames) => {
  if (!name) return '';
  const match = name.match(/^(.*\S)\s+(\d+)$/);
  const base = match && existingNames.includes(match[1]) ? match[1] : name;
  let n = 2;
  while (existingNames.includes(`${base} ${n}`)) n += 1;
  return `${base} ${n}`;
};

export function CharacterProvider({ children }) {
  const [store, setStore] = useState(getInitialStore);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (error) {
      console.warn('Não foi possível salvar as fichas.', error);
    }
  }, [store]);

  // O personagem aberto no momento
  const character =
    store.characters.find((c) => c.id === store.activeId) || store.characters[0];

 
  const setCharacter = (updater) => {
    setStore((prev) => ({
      ...prev,
      characters: prev.characters.map((c) =>
        c.id === prev.activeId ? updater(c) : c
      ),
    }));
  };

  
  const characters = store.characters.map((c) => ({ id: c.id, name: c.name }));

  const switchCharacter = (id) => {
    setStore((prev) =>
      prev.characters.some((c) => c.id === id) ? { ...prev, activeId: id } : prev
    );
  };

  const createCharacter = () => {
    const blank = { ...getDefaultState(), id: newId() };
    setStore((prev) => ({
      activeId: blank.id,
      characters: [...prev.characters, blank],
    }));
  };

  const duplicateCharacter = () => {
    setStore((prev) => {
      const current = prev.characters.find((c) => c.id === prev.activeId);
      if (!current) return prev;
      const copy = {
        ...structuredClone(current),
        id: newId(),
        name: nextCopyName(current.name, prev.characters.map((c) => c.name)),
      };
      return { activeId: copy.id, characters: [...prev.characters, copy] };
    });
  };

  const deleteCharacter = () => {
    const label = character.name || 'este personagem';
    if (!window.confirm(`Apagar ${label}? Isso não pode ser desfeito.`)) return;

    setStore((prev) => {
      const remaining = prev.characters.filter((c) => c.id !== prev.activeId);
      if (remaining.length === 0) return createBlankStore();
      const index = prev.characters.findIndex((c) => c.id === prev.activeId);
      const next = remaining[Math.min(index, remaining.length - 1)];
      return { activeId: next.id, characters: remaining };
    });
  };

  // Importar cria um personagem novo (não apaga nenhum que já existe)
  const importCharacter = (data) => {
    const imported = { ...mergeWithDefaults(data), id: newId() };
    setStore((prev) => ({
      activeId: imported.id,
      characters: [...prev.characters, imported],
    }));
  };

  const updateAttribute = (attr, value) => {
    setCharacter(prev => ({ ...prev, attributes: { ...prev.attributes, [attr]: Number(value) } }));
  };

  const updateVital = (vital, value) => {
    setCharacter(prev => ({ ...prev, vitals: { ...prev.vitals, [vital]: Number(value) } }));
  };

  const updateSave = (save, value) => {
    setCharacter(prev => ({ ...prev, saves: { ...prev.saves, [save]: Number(value) } }));
  };

  const updateSkill = (skill, field, value) => {
    setCharacter(prev => ({
      ...prev,
      skills: { ...prev.skills, [skill]: value }
    }));
  };

  // Perícias que podem ser compradas mais de uma vez
  const addSkillEntry = (skill) => {
    const entry = { id: newId(), rank: 'I', specialty: '' };
    setCharacter(prev => ({
      ...prev,
      skills: { ...prev.skills, [skill]: [...(prev.skills[skill] || []), entry] }
    }));
  };

  const updateSkillEntry = (skill, id, field, value) => {
    setCharacter(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: (prev.skills[skill] || []).map(e => e.id === id ? { ...e, [field]: value } : e)
      }
    }));
  };

  const removeSkillEntry = (skill, id) => {
    setCharacter(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: (prev.skills[skill] || []).filter(e => e.id !== id)
      }
    }));
  };

  const updateHeader = (field, value) => {
    setCharacter(prev => ({ ...prev, [field]: value }));
  };

  const updateEquipment = (slot, value) => {
    setCharacter(prev => ({
      ...prev,
      equipment: { ...prev.equipment, [slot]: value }
    }));
  };

  const addResistance = (kind) => {
    const item = { id: newId(), text: '' };
    setCharacter(prev => ({
      ...prev,
      resistances: { ...prev.resistances, [kind]: [...(prev.resistances?.[kind] || []), item] }
    }));
  };

  const updateResistance = (kind, id, text) => {
    setCharacter(prev => ({
      ...prev,
      resistances: {
        ...prev.resistances,
        [kind]: (prev.resistances?.[kind] || []).map(i => i.id === id ? { ...i, text } : i)
      }
    }));
  };

  const removeResistance = (kind, id) => {
    setCharacter(prev => ({
      ...prev,
      resistances: {
        ...prev.resistances,
        [kind]: (prev.resistances?.[kind] || []).filter(i => i.id !== id)
      }
    }));
  };

  const addAbility = () => {
    const newAbility = { id: newId(), name: 'Nova Habilidade', description: '' };
    setCharacter(prev => ({ ...prev, customAbilities: [...(prev.customAbilities || []), newAbility] }));
  };

  const updateAbility = (id, field, value) => {
    setCharacter(prev => ({
      ...prev,
      customAbilities: (prev.customAbilities || []).map(a => a.id === id ? { ...a, [field]: value } : a)
    }));
  };

  const removeAbility = (id) => {
    setCharacter(prev => ({ ...prev, customAbilities: (prev.customAbilities || []).filter(a => a.id !== id) }));
  };

  const addWeapon = () => {
    const weapon = {
      id: newId(),
      name: '',
      damageLight: '',
      damageStandard: '',
      damageHeavy: '',
      range: '',
      properties: '',
      maneuvers: [],
    };
    setCharacter(prev => ({ ...prev, weapons: [...(prev.weapons || []), weapon] }));
  };

  const updateWeapon = (id, field, value) => {
    setCharacter(prev => ({
      ...prev,
      weapons: (prev.weapons || []).map(w => w.id === id ? { ...w, [field]: value } : w)
    }));
  };

  const removeWeapon = (id) => {
    setCharacter(prev => ({ ...prev, weapons: (prev.weapons || []).filter(w => w.id !== id) }));
  };

  const addManeuver = (weaponId) => {
    setCharacter(prev => ({
      ...prev,
      weapons: (prev.weapons || []).map(w => {
        const current = w.maneuvers || [];
        if (w.id !== weaponId || current.length >= MAX_MANEUVERS) return w;
        const maneuver = { id: newId(), name: '', description: '' };
        return { ...w, maneuvers: [...current, maneuver] };
      })
    }));
  };

  const updateManeuver = (weaponId, maneuverId, field, value) => {
    setCharacter(prev => ({
      ...prev,
      weapons: (prev.weapons || []).map(w =>
        w.id === weaponId
          ? {
              ...w,
              maneuvers: (w.maneuvers || []).map(m =>
                m.id === maneuverId ? { ...m, [field]: value } : m
              )
            }
          : w
      )
    }));
  };

  const removeManeuver = (weaponId, maneuverId) => {
    setCharacter(prev => ({
      ...prev,
      weapons: (prev.weapons || []).map(w =>
        w.id === weaponId
          ? { ...w, maneuvers: (w.maneuvers || []).filter(m => m.id !== maneuverId) }
          : w
      )
    }));
  };

  const addItem = () => {
    const item = { id: newId(), name: '', quantity: 1, note: '' };
    setCharacter(prev => ({ ...prev, inventory: [...(prev.inventory || []), item] }));
  };

  const updateItem = (id, field, value) => {
    setCharacter(prev => ({
      ...prev,
      inventory: (prev.inventory || []).map(i => i.id === id ? { ...i, [field]: value } : i)
    }));
  };

  const removeItem = (id) => {
    setCharacter(prev => ({ ...prev, inventory: (prev.inventory || []).filter(i => i.id !== id) }));
  };

  const updateNote = (field, value) => {
    setCharacter(prev => ({ ...prev, notes: { ...prev.notes, [field]: value } }));
  };

  return (
    <CharacterContext.Provider value={{
      character,
      characters,
      activeId: store.activeId,
      switchCharacter,
      createCharacter,
      duplicateCharacter,
      deleteCharacter,
      importCharacter,
      updateAttribute,
      updateVital,
      updateSave,
      updateSkill,
      addSkillEntry,
      updateSkillEntry,
      removeSkillEntry,
      updateHeader,
      updateEquipment,
      addAbility,
      updateAbility,
      removeAbility,
      addWeapon,
      updateWeapon,
      removeWeapon,
      addManeuver,
      updateManeuver,
      removeManeuver,
      addResistance,
      updateResistance,
      removeResistance,
      addItem,
      updateItem,
      removeItem,
      updateNote,
    }}>
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacter() {
  const context = useContext(CharacterContext);
  if (!context) throw new Error('useCharacter deve ser usado dentro de um CharacterProvider');
  return context;
}