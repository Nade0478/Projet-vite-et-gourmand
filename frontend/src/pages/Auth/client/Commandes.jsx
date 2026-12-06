import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import useFetch from "../../../hooks/useFetch";
import CommandeCard from "../../../components/clients/CommandeCard";

export default function Commandes() {
  const { data: commandes, loading, error, get } = useFetch();

  useEffect(() => {
    get("/mes-commandes");
  }, [get]);

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/profile" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>
        <h1 className="fw-bold mb-4">Mes commandes</h1>

        {loading && <p>Chargement...</p>}

        {error && (
          <div className="alert alert-danger">
            Impossible de récupérer vos commandes pour le moment.
          </div>
        )}

        {!loading &&
          !error &&
          Array.isArray(commandes) &&
          commandes.length === 0 && (
            <p className="text-muted">Vous n'avez pas encore de commande.</p>
          )}

        {Array.isArray(commandes) &&
          commandes.map((commande) => (
            <CommandeCard key={commande.id} commande={commande} />
          ))}
      </div>
      <Footer />
    </>
  );
}
