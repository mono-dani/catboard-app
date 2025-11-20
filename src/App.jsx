import React, { useState, useEffect } from 'react';
import FactCard from './components/FactCard';
import './App.css';

function App() {
  const [facts, setFacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCatFacts = async () => {
    try {
      setLoading(true);
      setError(null);

      // USAMOS LA API NUEVA Y ESTABLE
      const response = await fetch('https://catfact.ninja/facts?limit=10');
      
      if (!response.ok) {
        throw new Error('Error al conectar con el servidor');
      }

      const data = await response.json();
      
      // Esta API devuelve los datos dentro de una propiedad llamada "data"
      setFacts(data.data);

    } catch (err) {
      console.error("Error:", err);
      setError('Hubo un error cargando los datos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatFacts();
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🐱 CatBoard</h1>
        <p>Panel de control de datos curiosos felinos</p>
      </header>

      <main className="dashboard-content">
        {loading && <div className="loading">Cargando datos...</div>}
        
        {error && (
          <div className="error">
            <p>{error}</p>
            <button onClick={fetchCatFacts} style={{marginTop: '10px', padding: '10px', cursor: 'pointer'}}>
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="facts-grid">
            {facts.map((fact, index) => (
              // Usamos 'index' como key porque esta API no trae IDs únicos
              <FactCard key={index} fact={fact} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;