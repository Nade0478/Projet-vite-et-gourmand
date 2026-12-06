import { Link } from "react-router-dom";

export default function CardMenu({ menu }) {
  return (
    <div className="card shadow-sm m-3">
      <div className="card-body">
        <div className="d-flex justify-content-between flex-wrap mb-2">
          <h2 className="h5 fw-bold mb-0">{menu.titre}</h2>
          <div className="d-flex gap-2">
            {menu.theme && (
              <span className="badge bg-secondary">{menu.theme.libelle}</span>
            )}
            {menu.regime && (
              <span className="badge bg-success">{menu.regime.libelle}</span>
            )}
          </div>
        </div>

        <p className="text-muted">{menu.description}</p>

        <p className="mb-1">À partir de {menu.nombre_personne_min} personnes</p>
        <p className="fw-bold mb-3">{menu.prix_par_personne} € / pers.</p>

        <Link to={`/menus/${menu.id}`} className="btn btn-dark">
          Voir le détail
        </Link>
      </div>
    </div>
  );
}
