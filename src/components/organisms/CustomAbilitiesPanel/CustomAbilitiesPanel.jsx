import { Button } from '../../atoms/Button/Button';
import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './CustomAbilitiesPanel.module.css';

export function CustomAbilitiesPanel() {
  const { character, addAbility, updateAbility, removeAbility } = useCharacter();
  const abilities = character.customAbilities || [];

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Habilidades Especiais</h2>
      
      <div className={styles.list}>
        {abilities.map((ability) => (
          <div key={ability.id} className={styles.card}>
            <div className={styles.header}>
              <input 
                className={styles.nameInput} 
                value={ability.name} 
                onChange={(e) => updateAbility(ability.id, 'name', e.target.value)} 
                placeholder="Nome da Habilidade"
              />
              <button 
                className={styles.removeBtn} 
                onClick={() => removeAbility(ability.id)}
                title="Remover"
              >
                ✕
              </button>
            </div>
            <textarea 
              className={styles.descInput} 
              value={ability.description} 
              onChange={(e) => updateAbility(ability.id, 'description', e.target.value)} 
              placeholder="Descrição da habilidade, regras, custos de Númen, etc..."
              rows={3}
            />
          </div>
        ))}
      </div>

      <Button onClick={addAbility}>+ Adicionar Habilidade</Button>
    </div>
  );
}