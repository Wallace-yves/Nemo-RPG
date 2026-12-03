import { useRef } from 'react';
import { Button } from '../../atoms/Button/Button';
import { useCharacter } from '../../../contexts/CharacterContext';
import styles from './BackupActions.module.css';


const toFileName = (name) => {
  const clean = (name || 'ficha')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `${clean || 'ficha'}.json`;
};

export function BackupActions() {
  const { character, importCharacter } = useCharacter();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(character, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = toFileName(character.name);
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; 
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());
      const isValid =
        data &&
        typeof data === 'object' &&
        !Array.isArray(data) &&
        data.attributes &&
        typeof data.attributes === 'object';

      if (!isValid) {
        window.alert('Esse arquivo não parece ser uma ficha válida.');
        return;
      }

       importCharacter(data);
      
    } catch {
      window.alert('Não foi possível ler esse arquivo.');
    }
  };

  return (
    <>
      <Button variant="ghost" onClick={handleExport}>
        Exportar
      </Button>
      <Button variant="ghost" onClick={() => fileInputRef.current?.click()}>
        Importar
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        className={styles.hidden}
        onChange={handleFileChange}
      />
    </>
  );
}