import { WeaponCard } from '../../molecules/WeaponCard/WeaponCard';
import { Button } from '../../atoms/Button/Button';
import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './WeaponsPanel.module.css';

export function WeaponsPanel() {
  const {
    character,
    addWeapon,
    updateWeapon,
    removeWeapon,
    addManeuver,
    updateManeuver,
    removeManeuver,
  } = useCharacter();
  const weapons = character.weapons || [];

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Armas</h2>

      <div className={styles.list}>
        {weapons.map((weapon) => (
          <WeaponCard
            key={weapon.id}
            weapon={weapon}
            onChange={(field, value) => updateWeapon(weapon.id, field, value)}
            onRemove={() => removeWeapon(weapon.id)}
            onAddManeuver={() => addManeuver(weapon.id)}
            onChangeManeuver={(maneuverId, field, value) =>
              updateManeuver(weapon.id, maneuverId, field, value)
            }
            onRemoveManeuver={(maneuverId) =>
              removeManeuver(weapon.id, maneuverId)
            }
          />
        ))}
      </div>

      <Button onClick={addWeapon}>+ Adicionar Arma</Button>
    </div>
  );
}