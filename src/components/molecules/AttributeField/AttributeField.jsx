
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import styles from './AttributeField.module.css';

export function AttributeField({ name, value, onChange }) {
  const alterarValor = (quantidade) => {
    const novoValor = Number(value || 0) + quantidade;

    onChange({
      target: {
        value: String(novoValor),
      },
    });
  };

  return (
    <div className={styles.container}>
      <Label>{name}</Label>

      <div className={styles.inputGroup}>
        <button
          type="button"
          className={styles.button}
          onClick={() => alterarValor(-1)}
        >
          −
        </button>

        <Input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={onChange}
          className={styles.inputAttr}
        />

        <button
          type="button"
          className={styles.button}
          onClick={() => alterarValor(1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
