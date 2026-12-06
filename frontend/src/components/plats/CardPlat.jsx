import React from "react";

export default function CardPlat({ plat, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm mb-4">
      {/* Image : ton API renvoie photo_path (null pour l'instant) */}
      {plat.photo_path && (
        <img
          src={plat.photo_path}
          alt={plat.titre_plat}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover" }}
        />
      )}

      <div className="card-body">
        {/* Nom */}
        <h3 className="card-title">{plat.titre_plat}</h3>

        {/* Description */}
        <p className="card-text text-muted">{plat.description}</p>

        {/* Allergènes */}
        {plat.allergenes?.length > 0 && (
          <p className="text-danger small">
            Allergènes : {plat.allergenes.map((a) => a.libelle).join(", ")}
          </p>
        )}

        {/* Boutons */}
        <div className="d-flex justify-content-between mt-3">
          <button onClick={() => onEdit(plat)} className="btn btn-primary">
            Modifier
          </button>

          <button onClick={() => onDelete(plat.id)} className="btn btn-danger">
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
