import React, { useEffect } from "react";
import useFetch from "../../hooks/useFetch";
import { Link } from "react-router-dom";
import Loader from "../../components/ui/Loader";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import AvisModeration from "../../components/avis/AvisModeration";

export default function Avis() {
  const { data: avis, loading, error, get, put } = useFetch();

  useEffect(() => {
    get("/avis");
  }, [get]);

  const moderer = async (id, statut) => {
    await put(`/avis/${id}`, { statut });
    get("/avis");
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/salarie" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>
        <h1 className="fw-bold mb-4">Modération des avis</h1>
        {error && (
          <div className="alert alert-danger">
            Impossible de récupérer les avis.
          </div>
        )}
        {loading ? (
          <Loader />
        ) : (
          <AvisModeration avis={avis} onModerer={moderer} />
        )}
      </div>
      <Footer />
    </>
  );
}
