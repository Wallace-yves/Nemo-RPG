import styles from './ListField.module.css';

export function ListField({ name, items = [], placeholder, onAdd, onChange, onRemove }) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.name}>{name}</span>
        <button
          type="button"
          className={styles.addBtn}
          onClick={onAdd}
          title="Adicionar"
        >
          +
        </button>
      </div>

      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <input
            className={styles.input}
            value={item.text}
            onChange={(e) => onChange(item.id, e.target.value)}
            placeholder={placeholder}
          />
          <button
            type="button"
            className={styles.removeBtn}
            onClick={() => onRemove(item.id)}
            title="Remover"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}