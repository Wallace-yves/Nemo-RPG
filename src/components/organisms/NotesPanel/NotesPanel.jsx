import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './NotesPanel.module.css';

const NOTE_FIELDS = [
  { key: 'history', label: 'História', placeholder: 'De onde vem, o que já viveu...' },
  { key: 'appearance', label: 'Aparência', placeholder: 'Como é, como se veste, marcas...' },
  { key: 'allies', label: 'Aliados e Inimigos', placeholder: 'Quem confia, quem quer vê-lo caído...' },
  { key: 'campaign', label: 'Anotações da Campanha', placeholder: 'Pistas, locais, combinados, pendências...' },
];

export function NotesPanel() {
  const { character, updateNote } = useCharacter();
  const notes = character.notes || {};

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Anotações</h2>

      <div className={styles.fields}>
        {NOTE_FIELDS.map(({ key, label, placeholder }) => (
          <label key={key} className={styles.field}>
            <span className={styles.label}>{label}</span>
            <textarea
              className={styles.textarea}
              value={notes[key] || ''}
              onChange={(e) => updateNote(key, e.target.value)}
              placeholder={placeholder}
              rows={6}
            />
          </label>
        ))}
      </div>
    </div>
  );
}