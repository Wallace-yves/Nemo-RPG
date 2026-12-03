import { Label } from '../../atoms/Label/Label';
import { Bar } from '../../atoms/Bar/Bar';
import { Input } from '../../atoms/Input/Input';
import styles from './ResourceTracker.module.css';

export function ResourceTracker({ label, current, max, color, onChangeCurrent, onChangeMax }) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Label>{label}</Label>
        <div className={styles.controls}>
          <Input 
            type="number" 
            value={current} 
            onChange={onChangeCurrent} 
            className={styles.numInput}
          />
          <span>/</span>
          <Input 
            type="number" 
            value={max} 
            onChange={onChangeMax} 
            className={styles.numInput}
          />
        </div>
      </div>
      <Bar current={current} max={max} color={color} />
    </div>
  );
}