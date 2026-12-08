import { AttributeField } from '../../molecules/AttributeField/AttributeField';
import { ListField } from '../../molecules/ListField/ListField';
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './AttributesPanel.module.css';

const ATTRIBUTES = [
  { key: 'forca', name: 'Força' },
  { key: 'agilidade', name: 'Agilidade' },
  { key: 'mente', name: 'Mente' },
  { key: 'espirito', name: 'Espírito' },
  { key: 'carisma', name: 'Carisma' },
];

const SAVES = [
  { key: 'negatividade', name: 'Negatividade' },
  { key: 'imobilizacao', name: 'Imobilização' },
  { key: 'explosao', name: 'Explosão' },
  { key: 'feiticaria', name: 'Feitiçaria' },
];

const SAVE_BASE = 12;

const RESISTANCE_LISTS = [
  { key: 'immunity', label: 'Imunidade', placeholder: 'Ex: Fogo' },
  { key: 'protection', label: 'Proteção', placeholder: '—' },
  { key: 'weakness', label: 'Fraquezas', placeholder: 'Ex: Eletricidade' },
];

export function AttributesPanel() {
  const {
    character,
    updateAttribute,
    updateSave,
    addResistance,
    updateResistance,
    removeResistance,
  } = useCharacter();
  const saves = character.saves || {};

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Atributos</h2>
      <div className={styles.grid}>
        {ATTRIBUTES.map((attr) => (
          <AttributeField
            key={attr.key}
            name={attr.name}
            value={character.attributes[attr.key]}
            onChange={(e) => updateAttribute(attr.key, e.target.value)}
          />
        ))}
      </div>

      <h3 className={styles.subtitle}>Salvaguardas</h3>
      <div className={styles.saves}>
        {SAVES.map((save) => {
          const bonus = saves[save.key] || 0;
          return (
            <div key={save.key} className={styles.saveBox}>
              <Label>{save.name}</Label>
              <span className={styles.saveValue}>{SAVE_BASE - bonus}</span>
              <div className={styles.bonusRow}>
                <span className={styles.bonusLabel}>Bônus</span>
                <Input
                  type="text"
                  inputMode="numeric"
                  className={styles.bonusInput}
                  value={bonus}
                  onChange={(e) => updateSave(save.key, e.target.value)}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.resistances}>
        {RESISTANCE_LISTS.map(({ key, label, placeholder }) => (
          <ListField
            key={key}
            name={label}
            placeholder={placeholder}
            items={character.resistances?.[key] || []}
            onAdd={() => addResistance(key)}
            onChange={(id, text) => updateResistance(key, id, text)}
            onRemove={(id) => removeResistance(key, id)}
          />
        ))}
      </div>
    </div>
  );
}