import React, { useState } from "react";

export default function RegimeEditor({ regime, onSubmit }) {
  const [libelle, setLibelle] = useState(regime?.libelle || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ libelle });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <div className="mb-3">
        <label htmlFor="libelle-regime" className="form-label">
          Nom du régime
        </label>
        <input
          id="libelle-regime"
          type="text"
          className="form-control"
          placeholder="Ex : Végétarien, Vegan, Sans gluten..."
          value={libelle}
          onChange={(e) => setLibelle(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-success w-100">
        Valider
      </button>
    </form>
  );
}
