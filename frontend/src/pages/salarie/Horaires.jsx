import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Loader from "../../components/ui/Loader";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import HorairesForm from "../../components/horaires/HorairesForm";

export default function Horaires() {
  const { data: horaires, loading, error, get, put } = useFetch();
  const [message, setMessage] = useState(null);

  useEffect(() => {
    get("/horaires");
  }, [get]);

  const enregistrer = async (id, donnees) => {
    try {
      await put(`/horaires/${id}`, donnees);
      setMessage({ type: "success", texte: "Horaire enregistré." });
      get("/horaires");
    } catch (e) {
      setMessage({
        type: "danger",
        texte: "L'enregistrement a échoué.",
      });
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/salarie" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>
        <h1 className="fw-bold mb-4">Horaires</h1>

        {error && (
          <div className="alert alert-danger">
            Impossible de récupérer les horaires.
          </div>
        )}

        {message && (
          <div className={`alert alert-${message.type}`} role="status">
            {message.texte}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          horaires?.map((h) => (
            <HorairesForm key={h.id} horaire={h} onSave={enregistrer} />
          ))
        )}
      </div>
      <Footer />
    </>
  );
}
