import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './CharacterSwitcher.module.css';

export function CharacterSwitcher() {
  const { characters, activeId, switchCharacter } = useCharacter();

  return (
    <select
      className={styles.select}
      value={activeId}
      onChange={(e) => switchCharacter(e.target.value)}
      aria-label="Personagem"
    >
      {characters.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name || 'Sem nome'}
        </option>
      ))}
    </select>
  );
}