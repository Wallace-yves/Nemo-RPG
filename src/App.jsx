import { CharacterProvider } from './contexts/CharacterContext';
import { CharacterSheetTemplate } from './components/templates/CharacterSheetTemplate/CharacterSheetTemplate';
import './App.css';

function App() {
  return (
    <CharacterProvider>
      <div className="app-container">
        <CharacterSheetTemplate />
      </div>
    </CharacterProvider>
  );
}

export default App;