import React from 'react';

const FactCard = ({ fact }) => {
  return (
    <div className="card">
      <div className="card-header">
        <span className="tag">Dato Curioso</span>
        {/* Usamos una fecha genérica porque esta API no trae fecha */}
        <span className="date">Hoy</span>
      </div>
      <div className="card-body">
        {/* En la nueva API, el texto viene en la propiedad 'fact' */}
        <p>{fact.fact}</p>
      </div>
      <div className="card-footer">
        <small>Fuente: CatFact Ninja</small>
      </div>
    </div>
  );
};

export default FactCard;