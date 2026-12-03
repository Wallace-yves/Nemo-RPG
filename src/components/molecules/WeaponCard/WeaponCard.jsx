import { MAX_MANEUVERS } from '../../../constants/weapons';
import styles from './WeaponCard.module.css';

const STAT_FIELDS = [
  { key: 'damageLight', label: 'Dano Leve' },
  { key: 'damageStandard', label: 'Dano Padrão' },
  { key: 'damageHeavy', label: 'Dano Pesado' },
  { key: 'range', label: 'Alcance' },
];

export function WeaponCard({
  weapon,
  onChange,
  onRemove,
  onAddManeuver,
  onChangeManeuver,
  onRemoveManeuver,
}) {
  const maneuvers = weapon.maneuvers || [];
  const isFull = maneuvers.length >= MAX_MANEUVERS;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <input
          className={styles.nameInput}
          value={weapon.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="Nome da Arma"
        />
        <button
          type="button"
          className={styles.removeBtn}
          onClick={onRemove}
          title="Remover arma"
        >
          ✕
        </button>
      </div>

      <div className={styles.stats}>
        {STAT_FIELDS.map(({ key, label }) => (
          <label key={key} className={styles.field}>
            <span className={styles.fieldLabel}>{label}</span>
            <input
              className={styles.fieldInput}
              value={weapon[key] || ''}
              onChange={(e) => onChange(key, e.target.value)}
              placeholder="—"
            />
          </label>
        ))}
      </div>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>Propriedades</span>
        <input
          className={`${styles.fieldInput} ${styles.leftAligned}`}
          value={weapon.properties || ''}
          onChange={(e) => onChange('properties', e.target.value)}
          placeholder="Ex: Leve, Versátil..."
        />
      </label>

      <details className={styles.maneuvers}>
        <summary className={styles.summary}>
          Manobras ({maneuvers.length}/{MAX_MANEUVERS})
        </summary>

        <div className={styles.maneuverList}>
          {maneuvers.map((maneuver) => (
            <div key={maneuver.id} className={styles.maneuver}>
              <div className={styles.maneuverHeader}>
                <input
                  className={styles.maneuverName}
                  value={maneuver.name}
                  onChange={(e) =>
                    onChangeManeuver(maneuver.id, 'name', e.target.value)
                  }
                  placeholder="Nome da manobra"
                />
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => onRemoveManeuver(maneuver.id)}
                  title="Remover manobra"
                >
                  ✕
                </button>
              </div>
              <textarea
                className={styles.maneuverDesc}
                value={maneuver.description}
                onChange={(e) =>
                  onChangeManeuver(maneuver.id, 'description', e.target.value)
                }
                placeholder="Efeito, custo, condições..."
                rows={2}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          className={styles.addManeuver}
          onClick={onAddManeuver}
          disabled={isFull}
        >
          {isFull ? 'Limite de manobras' : '+ Manobra'}
        </button>
      </details>
    </div>
  );
}