import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import useAuth from "../../hooks/useAuth";
import Loader from "../../components/ui/Loader";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function MenuDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: menu, loading, get } = useFetch();

  useEffect(() => {
    get(`/menus/${id}`);
  }, [id, get]);

  const handleCommander = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/commandes/nouvelle", { state: { menuId: menu.id } });
  };

  if (loading) return <Loader />;

  if (!menu) return <p className="text-center mt-4">Menu introuvable.</p>;

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <div className="card shadow-sm mx-auto" style={{ maxWidth: "800px" }}>
          <div className="card-body">
            <h1 className="card-title fw-bold mb-3">{menu.titre}</h1>

            <p className="text-muted mb-3">{menu.description}</p>

            <div className="mb-3 d-flex flex-wrap gap-2">
              {menu.regime && (
                <span className="badge bg-success">
                  Régime : {menu.regime.libelle}
                </span>
              )}
              {menu.theme && (
                <span className="badge bg-secondary">
                  Thème : {menu.theme.libelle}
                </span>
              )}
            </div>

            <p className="mb-1">
              À partir de {menu.nombre_personne_min} personnes
            </p>
            <p className="fs-4 fw-bold mb-1">
              {menu.prix_par_personne} € / pers.
            </p>
            <p className="text-muted mb-3">
              Commandes restantes : {menu.quantite_restante}
            </p>

            <h2 className="fw-semibold mt-4 mb-3">Plats inclus</h2>

            {menu.plats?.length > 0 ? (
              <ul className="list-group mb-4">
                {menu.plats.map((p) => (
                  <li key={p.id} className="list-group-item">
                    <strong>{p.titre_plat}</strong>
                    {p.description && (
                      <div className="text-muted small">{p.description}</div>
                    )}
                    {p.allergenes?.length > 0 ? (
                      <div className="text-danger small">
                        Allergènes :{" "}
                        {p.allergenes.map((a) => a.libelle).join(", ")}
                      </div>
                    ) : (
                      <div className="text-muted small">Aucun allergène</div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted mb-4">
                Aucun plat renseigné pour ce menu.
              </p>
            )}

            <button
              type="button"
              className="btn btn-dark"
              onClick={handleCommander}
              disabled={menu.quantite_restante <= 0}
            >
              Commander ce menu
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
