import { useState } from "react";
import { AttributesPanel } from "../../organisms/AttributesPanel/AttributesPanel";
import { VitalsPanel } from "../../organisms/VitalsPanel/VitalsPanel";
import { SkillsPanel } from "../../organisms/SkillsPanel/SkillsPanel";
import { EquipmentPanel } from "../../organisms/EquipmentPanel/EquipmentPanel";
import { WeaponsPanel } from "../../organisms/WeaponsPanel/WeaponsPanel";
import { CustomAbilitiesPanel } from "../../organisms/CustomAbilitiesPanel/CustomAbilitiesPanel";
import { Button } from "../../atoms/Button/Button";
import { useCharacter } from "../../../contexts/CharacterContext";
import { CharacterSwitcher } from "../../molecules/CharacterSwitcher/CharacterSwitcher";
import { BackupActions } from "../../molecules/BackupActions/BackupActions";
import { InventoryPanel } from "../../organisms/InventoryPanel/InventoryPanel";
import { NotesPanel } from "../../organisms/NotesPanel/NotesPanel";
import styles from "./CharacterSheetTemplate.module.css";

const SIDES = [
  { key: "front", label: "Frente" },
  { key: "back", label: "Verso" },
  { key: "backpack", label: "Mochila" },
  { key: "notes", label: "Anotações" },
];

export function CharacterSheetTemplate() {
    const {
    character,
    updateHeader,
    createCharacter,
    duplicateCharacter,
    deleteCharacter,
  } = useCharacter();
  const [side, setSide] = useState("front");

  return (
    <div className={styles.container}>
      <div className={styles.header}>
          <div className={styles.actions}>
          <CharacterSwitcher />
          <div className={styles.actionGroup}>
            <Button variant="ghost" onClick={createCharacter}>
              Novo
            </Button>
            <Button variant="ghost" onClick={duplicateCharacter}>
              Duplicar
            </Button>
            <BackupActions />
            <Button variant="ghostDanger" onClick={deleteCharacter}>
              Apagar
            </Button>
          </div>
        </div>

        <input
          className={styles.nameInput}
          value={character.name}
          onChange={(e) => updateHeader("name", e.target.value)}
          placeholder="Nome do Personagem"
        />

        <div className={styles.divider}>
          <span className={styles.diamond} />
        </div>

        <div className={styles.fields}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>Arquétipo</span>
            <input
              className={styles.fieldInput}
              value={character.archetype}
              onChange={(e) => updateHeader("archetype", e.target.value)}
              placeholder="—"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>Espécie / Estirpe</span>
            <input
              className={styles.fieldInput}
              value={character.species || ""}
              onChange={(e) => updateHeader("species", e.target.value)}
              placeholder="—"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>Vocação</span>
            <input
              className={styles.fieldInput}
              value={character.vocation || ""}
              onChange={(e) => updateHeader("vocation", e.target.value)}
              placeholder="—"
            />
          </label>
        </div>

        <div className={styles.stats}>
          <label className={styles.stat}>
            <span className={styles.fieldLabel}>Nível</span>
            <input
              type="text"
              inputMode="numeric"
              className={styles.statInput}
              value={character.level}
              onChange={(e) => {
                const valor = e.target.value;

                if (/^\d{0,2}$/.test(valor) && Number(valor) <= 50) {
                  updateHeader("level", valor === '' ? 0 : Number(valor));
                }
              }}
              onBlur={() => {
                if (character.level < 1) updateHeader("level", 1);
              }}
            />
          </label>

          <label className={styles.stat}>
            <span className={styles.fieldLabel}>Glória</span>
            <input
              type="text"
              inputMode="numeric"
              className={styles.statInput}
              value={character.glory}
              onChange={(e) => {
                const valor = e.target.value;

                if (/^\d{0,4}$/.test(valor) && Number(valor) <= 9999) {
                  updateHeader("glory", valor === '' ? 0 : Number(valor));
                }
              }}
            />
          </label>
        </div>
      </div>

      <div className={styles.tabs} role="tablist">
        {SIDES.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={side === key}
            className={`${styles.tab} ${side === key ? styles.tabActive : ""}`}
            onClick={() => setSide(key)}
          >
            {label}
          </button>
        ))}
      </div>

      
      <div key={side} className={styles.side}>
        {side === "front" && (
          <div className={styles.grid}>
            <div>
              <AttributesPanel />
              <VitalsPanel />
            </div>
            <div>
              <SkillsPanel />
            </div>
          </div>
        )}

        {side === "back" && (
          <div>
            <EquipmentPanel />
            <WeaponsPanel />
            <CustomAbilitiesPanel />
          </div>
        )}

        {side === "backpack" && <InventoryPanel />}

        {side === "notes" && <NotesPanel />}
      </div>
    </div>
  );
}