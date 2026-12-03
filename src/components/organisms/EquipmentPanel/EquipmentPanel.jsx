import { Label } from "../../atoms/Label/Label";
import { Input } from "../../atoms/Input/Input";
import { KnightFigure } from './KnightFigure';
import { detectWeaponType } from "./weaponTypes";
import { useCharacter } from "../../../contexts/CharacterContext";
import styles from "./EquipmentPanel.module.css";

export function EquipmentPanel() {
  const { character, updateEquipment } = useCharacter();
  const equipment = character.equipment || {};
  const weapon1 = detectWeaponType(equipment.arma1);
  const weapon2 = detectWeaponType(equipment.arma2);

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Equipamentos</h2>

      <div className={styles.gridLayout}>
        {/* Coluna Esquerda */}
        <div className={styles.column}>
          <div className={styles.slot}>
            <Label>Acessório 1</Label>
            <Input
              value={equipment.acessorio1 || ""}
              onChange={(e) => updateEquipment("acessorio1", e.target.value)}
              placeholder="Ex: Anel de Proteção"
            />
          </div>
          <div className={styles.slot}>
            <Label>Arma 1</Label>
            <Input
              value={equipment.arma1 || ""}
              onChange={(e) => updateEquipment("arma1", e.target.value)}
              placeholder="Ex: Gládio"
            />
          </div>
        </div>

        {/* Boneco Central (Cavaleiro Armadurado SVG) */}
        <div className={styles.centerFigure}>
          <KnightFigure
            className={styles.silhouette}
            weapon1={weapon1}
            weapon2={weapon2}
          />
        </div>

        {/* Coluna Direita */}
        <div className={styles.column}>
          <div className={styles.slot}>
            <Label>Acessório 2</Label>
            <Input
              value={equipment.acessorio2 || ""}
              onChange={(e) => updateEquipment("acessorio2", e.target.value)}
              placeholder="Ex: Amuleto"
            />
          </div>
          <div className={styles.slot}>
            <Label>Arma 2</Label>
            <Input
              value={equipment.arma2 || ""}
              onChange={(e) => updateEquipment("arma2", e.target.value)}
              placeholder="Ex: Broquel"
            />
          </div>
        </div>
      </div>

      {/* Vestimenta embaixo do boneco */}
      <div className={styles.vestimentaSlot}>
        <Label>Vestimenta</Label>
        <Input
          value={equipment.vestimenta || ""}
          onChange={(e) => updateEquipment("vestimenta", e.target.value)}
          placeholder="Ex: Armadura de Couro"
        />
      </div>
    </div>
  );
}
