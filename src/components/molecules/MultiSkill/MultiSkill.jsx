import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import styles from './MultiSkill.module.css';

const RANKS = ['I', 'II', 'III', 'IV', 'V'];

export function MultiSkill({ name, entries = [], onAdd, onChange, onRemove }) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Label>{name}</Label>
        <button
          type="button"
          className={styles.addBtn}
          onClick={onAdd}
          title="Adicionar"
        >
          +
        </button>
      </div>

      {entries.map((entry) => (
        <div key={entry.id} className={styles.entry}>
          <Input
            className={styles.specialty}
            value={entry.specialty}
            onChange={(e) => onChange(entry.id, 'specialty', e.target.value)}
            placeholder="Especifique... (ex: Adagas)"
          />
          <select
            className={styles.rankSelect}
            value={entry.rank}
            onChange={(e) => onChange(entry.id, 'rank', e.target.value)}
          >
            {RANKS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <button
            type="button"
            className={styles.removeBtn}
            onClick={() => onRemove(entry.id)}
            title="Remover"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}