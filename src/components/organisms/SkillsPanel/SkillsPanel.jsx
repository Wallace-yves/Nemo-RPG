import { SkillRow } from '../../molecules/SkillRow/SkillRow';
import { MultiSkill } from '../../molecules/MultiSkill/MultiSkill';
import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './SkillsPanel.module.css';

export function SkillsPanel() {
  const {
    character,
    updateSkill,
    addSkillEntry,
    updateSkillEntry,
    removeSkillEntry,
  } = useCharacter();

  const skillsConfig = [
    { key: 'arcanismo', name: 'Arcanismo' },
    { key: 'atletismo', name: 'Atletismo' },
    { key: 'briga', name: 'Briga' },
    { key: 'ciencias', name: 'Ciências' },
    { key: 'enganacao', name: 'Enganação' },
    { key: 'fantasia', name: 'Fantasia' },
    { key: 'furtividade', name: 'Furtividade' },
    { key: 'historia', name: 'História' },
    { key: 'intimidacao', name: 'Intimidação' },
    { key: 'investigacao', name: 'Investigação' },
    { key: 'montaria', name: 'Montaria' },
    { key: 'percepcao', name: 'Percepção' },
    { key: 'perseveranca', name: 'Perseverança' },
    { key: 'reflexos', name: 'Reflexos' },
    { key: 'sagacidade', name: 'Sagacidade' },
    { key: 'sobrevivencia', name: 'Sobrevivência' },
    { key: 'sintese', name: 'Síntese' },
  ];

  // Perícias que podem ser compradas várias vezes, cada uma com sua especialidade
  const multiSkillsConfig = [
    { key: 'linguagem', name: 'Linguagem' },
    { key: 'maestria', name: 'Maestria' },
    { key: 'oficio', name: 'Ofício' },
    { key: 'performance', name: 'Performance' },
    { key: 'pilotagem', name: 'Pilotagem' },
  ];

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Habilidades</h2>
      <div className={styles.grid}>
        {skillsConfig.map((skill) => (
          <SkillRow
            key={skill.key}
            name={skill.name}
            skillData={character.skills[skill.key]}
            onChange={(field, value) => updateSkill(skill.key, field, value)}
          />
        ))}
      </div>

      <div className={styles.multiList}>
        {multiSkillsConfig.map((skill) => (
          <MultiSkill
            key={skill.key}
            name={skill.name}
            entries={character.skills[skill.key]}
            onAdd={() => addSkillEntry(skill.key)}
            onChange={(id, field, value) => updateSkillEntry(skill.key, id, field, value)}
            onRemove={(id) => removeSkillEntry(skill.key, id)}
          />
        ))}
      </div>
    </div>
  );
}