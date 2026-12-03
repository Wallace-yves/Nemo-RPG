import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import styles from './SkillRow.module.css';

export function SkillRow({ name, skillData, onChange, hasSpecialty = false }) {
  const isObject = typeof skillData === 'object' && skillData !== null;
  const rank = isObject ? skillData.rank : skillData;
  const specialty = isObject ? skillData.specialty : '';

  return (
    <div className={styles.container}>
      <div className={styles.mainRow}>
        <Label>{name}</Label>
        <select 
          className={styles.rankSelect} 
          value={rank || ''} 
          onChange={(e) => onChange('rank', e.target.value)}
        >
          <option value="">-</option>
          <option value="I">I</option>
          <option value="II">II</option>
          <option value="III">III</option>
          <option value="IV">IV</option>
          <option value="V">V</option>
        </select>
      </div>
      
      {hasSpecialty && (
        <Input 
          className={styles.specialtyInput}
          value={specialty}
          onChange={(e) => onChange('specialty', e.target.value)}
          placeholder="Especifique..."
        />
      )}
    </div>
  );
}