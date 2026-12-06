import React, { useCallback, useEffect, useState } from "react";
import useFetch from "../../hooks/useFetch";
import { Link } from "react-router-dom";
import Loader from "../../components/ui/Loader";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CommandeFilters from "../../components/commandes/CommandeFilters";
import CommandesTable from "../../components/commandes/CommandesTable";
import CommandeAnnulationModal from "../../components/commandes/CommandeAnnulationModal";

export default function Commandes() {
  const { data: commandes, loading, error, get, put } = useFetch();
  const [filtres, setFiltres] = useState({ statut: "", client: "" });
  const [aAnnuler, setAAnnuler] = useState(null);
  const [message, setMessage] = useState(null);

  const charger = useCallback(() => {
    const params = new URLSearchParams();
    if (filtres.statut) params.append("statut", filtres.statut);
    if (filtres.client) params.append("client", filtres.client);
    get(`/commandes?${params.toString()}`);
  }, [get, filtres]);

  useEffect(() => {
    charger();
  }, [charger]);

  const changerStatut = async (id, statut) => {
    try {
      await put(`/commandes/${id}`, { statut });
      setMessage({ type: "success", texte: "Statut mis à jour." });
      charger();
    } catch (e) {
      setMessage({
        type: "danger",
        texte: "Le changement de statut a échoué.",
      });
    }
  };

  const annuler = async (id, donnees) => {
    try {
      await put(`/commandes/${id}`, { statut: "annulée", ...donnees });
      setMessage({ type: "success", texte: "Commande annulée." });
      setAAnnuler(null);
      charger();
    } catch (e) {
      setMessage({ type: "danger", texte: "L'annulation a échoué." });
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/salarie" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>
        <h1 className="fw-bold mb-4">Commandes</h1>

        {error && (
          <div className="alert alert-danger">
            Impossible de récupérer les commandes.
          </div>
        )}

        {message && (
          <div className={`alert alert-${message.type}`} role="status">
            {message.texte}
          </div>
        )}

        <CommandeFilters onFilter={setFiltres} />

        {loading ? (
          <Loader />
        ) : (
          <CommandesTable
            commandes={commandes}
            onStatutChange={changerStatut}
            onAnnuler={setAAnnuler}
          />
        )}

        {aAnnuler && (
          <CommandeAnnulationModal
            commande={aAnnuler}
            onConfirm={annuler}
            onClose={() => setAAnnuler(null)}
          />
        )}
      </div>
      <Footer />
    </>
  );
}
