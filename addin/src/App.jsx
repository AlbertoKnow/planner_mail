import { useState, useEffect } from 'react';
import Board from './components/Board/Board';
import { useOutlookMails } from './hooks/useOutlookMails';
import './App.css';

const App = () => {
  const [officeReady, setOfficeReady] = useState(false);

  useEffect(() => {
    Office.onReady(() => setOfficeReady(true));
  }, []);

  const { grouped, loading, error, reload } = useOutlookMails(officeReady);

  if (!officeReady) {
    return <div className="status">Conectando con Outlook...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-title">Planner Mail</span>
        <button className="btn-refresh" onClick={reload} title="Actualizar">
          ↻
        </button>
      </header>

      {loading && <div className="status">Cargando correos...</div>}
      {error   && <div className="status error">Error: {error}</div>}

      {!loading && !error && (
        <Board grouped={grouped} onReload={reload} />
      )}
    </div>
  );
};

export default App;
