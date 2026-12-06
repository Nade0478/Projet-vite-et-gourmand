import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import useFetch from "../../../hooks/useFetch";
import AvisForm from "../../../components/clients/AvisForm";

// À ADAPTER : valeur exacte du statut "terminée" en base
const STATUT_TERMINE = "terminée";

export default function Avis() {
  const { data: commandes, loading, error, get } = useFetch();

  useEffect(() => {
    get("/mes-commandes");
  }, [get]);

  const commandesTerminees = Array.isArray(commandes)
    ? commandes.filter((c) => c.statut === STATUT_TERMINE)
    : [];

 return (
   <>
     <Navbar />
     <div className="container my-4">
       <Link to="/profile" className="btn btn-outline-secondary btn-sm mb-3">
         ← Retour au tableau de bord
       </Link>
       <h1 className="fw-bold mb-4">Mes avis</h1>

       {loading && <p>Chargement...</p>}

       {error && (
         <div className="alert alert-danger">
           Impossible de récupérer vos commandes pour le moment.
         </div>
       )}

       {!loading && !error && commandesTerminees.length === 0 && (
         <p className="text-muted">
           Vous pourrez donner votre avis dès qu'une commande sera terminée.
         </p>
       )}

       {commandesTerminees.map((commande) => (
         <div key={commande.id} className="card shadow-sm p-4 mb-3">
           <h2 className="h5 fw-bold mb-1">
             Commande n° {commande.numero_commande}
           </h2>
           <p className="text-muted mb-3">{commande.menu?.titre}</p>
           <AvisForm />
         </div>
       ))}
     </div>
     <Footer />
   </>
 );
}
