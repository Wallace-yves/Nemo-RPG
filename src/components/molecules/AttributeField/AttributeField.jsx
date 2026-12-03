import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import styles from './AttributeField.module.css';

export function AttributeField({ name, value, onChange }) {
  return (
    <div className={styles.container}>
      <Label>{name}</Label>
      <div className={styles.inputGroup}>
        <Input
          type="number"
          value={value}
          onChange={onChange}
          className={styles.inputAttr}
        />
      </div>
    </div>
  );
}