import { ResourceTracker } from "../../molecules/ResourceTracker/ResourceTracker";
import { Label } from "../../atoms/Label/Label";
import { useCharacter } from "../../../contexts/CharacterContext";
import { Input } from "../../atoms/Input/Input";
import styles from "./VitalsPanel.module.css";

const TOTAL_MORTES = 3;

const LIFE_STATS = [
  { key: "vitalidade", label: "Vitalidade", color: "#b22222" },
  { key: "resistencia", label: "Resistência", color: "#8b0000" },
  { key: "paladio", label: "Paládio", color: "#b8860b" },
  { key: "vidaExtra", label: "Vida Extra", color: "#ffd700" },
];

export function VitalsPanel() {
  const { character, updateVital } = useCharacter();
  const { vitals, attributes } = character;

  // Cálculos derivados do NEMO
  const defesa =
    5 +
    (vitals.defesaVest || 0) +
    (vitals.defesaAcc || 0) +
    (vitals.defesaEx || 0);

  const presenca =
    attributes.carisma * 2 + attributes.espirito + (vitals.presencaMod || 0);

  const alcanceCurto = Math.ceil(presenca / 2);
  const alcanceMedio = presenca;
  const alcanceLongo = presenca * 2;

  const velocidade = 5 + attributes.agilidade;

  const mortes = vitals.mortes || 0;

  // Clicar na última caixa marcada desmarca ela; senão marca até a clicada
  const toggleMorte = (index) => {
    updateVital("mortes", mortes === index + 1 ? index : index + 1);
  };

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Estatísticas Vitais</h2>

      <div className={styles.lifeGrid}>
        {LIFE_STATS.map(({ key, label, color }) => (
          <div
            key={key}
            className={styles.lifeBox}
            style={{ borderTopColor: color }}
          >
            <Label>{label}</Label>
            {key === "vitalidade" || key === "resistencia" ? (
              <div className={styles.lifeInputs}>
                <Input
                  type="text"
                  inputMode="numeric"
                  className={styles.lifeInput}
                  value={vitals[`${key}Current`]}
                  onChange={(e) => {
                    const valor = e.target.value;

                    if (/^\d*$/.test(valor)) {
                      const numero = valor === "" ? 0 : Number(valor);
                      const maximo = Number(vitals[`${key}Max`]) || 0;

                      if (numero <= maximo) {
                        updateVital(`${key}Current`, numero);
                      }
                    }
                  }}
                />

                <span>/</span>

                <Input
                  type="text"
                  inputMode="numeric"
                  className={styles.lifeInput}
                  value={vitals[`${key}Max`]}
                  onChange={(e) => {
                    const valor = e.target.value;

                    if (/^\d*$/.test(valor)) {
                      updateVital(
                        `${key}Max`,
                        valor === "" ? 0 : Number(valor),
                      );
                    }
                  }}
                />
              </div>
            ) : (
              <Input
                type="text"
                inputMode="numeric"
                className={styles.lifeInput}
                value={vitals[`${key}Max`]}
                onChange={(e) => {
                  const valor = e.target.value;

                  if (/^\d*$/.test(valor)) {
                    updateVital(`${key}Max`, valor === "" ? 0 : Number(valor));
                  }
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div className={styles.resources}>
        <ResourceTracker
          label="Sopro"
          current={vitals.soproCurrent}
          max={vitals.soproMax}
          color="#4b0082"
          onChangeCurrent={(e) => updateVital("soproCurrent", e.target.value)}
          onChangeMax={(e) => updateVital("soproMax", e.target.value)}
        />
        <ResourceTracker
          label="Estamina"
          current={vitals.estaminaCurrent}
          max={vitals.estaminaMax}
          color="#2e8b57"
          onChangeCurrent={(e) =>
            updateVital("estaminaCurrent", e.target.value)
          }
          onChangeMax={(e) => updateVital("estaminaMax", e.target.value)}
        />
      </div>

      <div className={styles.derivedStats}>
        <div className={`${styles.statBox} ${styles.statBoxWide}`}>
          <Label>Defesa</Label>
          <span className={styles.statValue}>{defesa}</span>
          <div className={styles.defenseBonuses}>
            <div className={styles.bonusField}>
              <span className={styles.bonusLabel}>Vest.</span>
              <Input
                type="number"
                className={styles.bonusInput}
                value={vitals.defesaVest || 0}
                onChange={(e) => updateVital("defesaVest", e.target.value)}
              />
            </div>
            <div className={styles.bonusField}>
              <span className={styles.bonusLabel}>Acc.</span>
              <Input
                type="number"
                className={styles.bonusInput}
                value={vitals.defesaAcc || 0}
                onChange={(e) => updateVital("defesaAcc", e.target.value)}
              />
            </div>
            <div className={styles.bonusField}>
              <span className={styles.bonusLabel}>Ex.</span>
              <Input
                type="number"
                className={styles.bonusInput}
                value={vitals.defesaEx || 0}
                onChange={(e) => updateVital("defesaEx", e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className={`${styles.statBox} ${styles.statBoxWide}`}>
          <Label>Presença</Label>

          <span className={styles.statValue}>{presenca}</span>

          <div className={styles.bonusField}>
            <span className={styles.bonusLabel}>Mod.</span>
            <Input
              type="text"
              inputMode="numeric"
              className={styles.bonusInput}
              value={vitals.presencaMod ?? 0}
              onChange={(e) => {
                const valor = e.target.value;

                if (/^\d*$/.test(valor)) {
                  updateVital("presencaMod", valor === "" ? 0 : Number(valor));
                }
              }}
            />
          </div>

          <div className={styles.presenceRanges}>
            <div>
              <span>Curto</span>
              <strong>{alcanceCurto}</strong>
            </div>
            <div>
              <span>Médio</span>
              <strong>{alcanceMedio}</strong>
            </div>
            <div>
              <span>Longo</span>
              <strong>{alcanceLongo}</strong>
            </div>
          </div>
        </div>
        <div className={styles.statBox}>
          <Label>Velocidade</Label>
          <span className={styles.statValue}>{velocidade}m</span>
        </div>
        <div className={styles.statBox}>
          <Label>Mortes</Label>
          <div className={styles.checks}>
            {Array.from({ length: TOTAL_MORTES }, (_, i) => (
              <input
                key={i}
                type="checkbox"
                className={styles.check}
                checked={i < mortes}
                onChange={() => toggleMorte(i)}
                aria-label={`Morte ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
