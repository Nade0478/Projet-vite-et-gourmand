import { useEffect } from "react";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

export default function ThemeAccueil() {
  const { data: themes, loading, error, get } = useFetch();

  useEffect(() => {
    get("/themes");
  }, [get]);

  if (loading) return <p className="text-center my-4">Chargement...</p>;

  if (error) {
    return (
      <div className="alert alert-danger text-center my-4">
        Impossible de récupérer les thèmes pour le moment.
      </div>
    );
  }

  if (!Array.isArray(themes) || themes.length === 0) return null;

  return (
    <section className="container my-5" aria-labelledby="titre-themes">
      <h2 id="titre-themes" className="fw-bold text-center mb-4">
        Nos thèmes
      </h2>

      <div className="row g-3">
        {themes.map((theme) => (
          <div key={theme.id} className="col-12 col-sm-6 col-lg-3">
            <Link
              to={`/menus?theme=${theme.id}`}
              className="card shadow-sm h-100 text-decoration-none text-dark"
            >
              <div className="card-body text-center">
                <h3 className="h5 fw-bold mb-2">{theme.libelle}</h3>
                <span className="small text-muted">Voir les menus</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
