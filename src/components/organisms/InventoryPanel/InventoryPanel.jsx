import { Button } from '../../atoms/Button/Button';
import { useCharacter } from '../../../contexts/CharacterContext';
import { useState } from 'react';
import styles from './InventoryPanel.module.css';

export function InventoryPanel() {
  const { character, updateHeader, addItem, updateItem, removeItem } =
    useCharacter();
  const items = character.inventory || [];
  const [activeNote, setActiveNote] = useState(null);

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Mochila</h2>

      <label className={styles.money}>
        <span className={styles.moneyLabel}>Quivar</span>
        <input
          className={styles.input}
          value={character.money || ''}
          onChange={(e) => updateHeader('money', e.target.value)}
          placeholder="Ex: 120 quivares"
        />
      </label>

      {items.length > 0 && (
        <div className={styles.columns}>
          <span>Item</span>
          <span>Qtd.</span>
          <span>Observação</span>
          <span />
        </div>
      )}

      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.row}>
            <input
              className={`${styles.input} ${styles.name}`}
              value={item.name}
              onChange={(e) => updateItem(item.id, 'name', e.target.value)}
              placeholder="Nome do item"
            />
            <input
              type="number"
              min="0"
              className={`${styles.input} ${styles.qty}`}
              value={item.quantity}
              onChange={(e) =>
                updateItem(item.id, 'quantity', Number(e.target.value))
              }
            />
           <div className={styles.noteWrapper}>
              <input
                className={`${styles.input} ${styles.note}`}
                value={item.note}
                onChange={(e) => updateItem(item.id, 'note', e.target.value)}
                placeholder="Observação"
                onClick={() =>
                  setActiveNote(activeNote === item.id ? null : item.id)
                }
              />

              {item.note && (
                <div
                  className={`${styles.noteTooltip} ${
                    activeNote === item.id ? styles.noteTooltipActive : ''
                  }`}
                >
                  {item.note}
                </div>
              )}
            </div>
            <button
              type="button"
              className={`${styles.removeBtn} ${styles.remove}`}
              onClick={() => removeItem(item.id)}
              title="Remover item"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <Button onClick={addItem}>+ Adicionar Item</Button>
    </div>
  );
}