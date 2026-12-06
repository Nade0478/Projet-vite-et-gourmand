// À ADAPTER : mets ici la valeur exacte du statut d'une commande
// qui n'a pas encore été acceptée (regarde la colonne `statut` en base).
const STATUT_MODIFIABLE = "en attente";

export default function CommandeCard({ commande }) {
  const peutModifier = commande.statut === STATUT_MODIFIABLE;

  const total = Number(commande.prix_menu) + Number(commande.prix_livraison);

  return (
    <div className="card shadow-sm p-4 mb-3">
      <div className="d-flex justify-content-between flex-wrap mb-2">
        <h2 className="h5 fw-bold mb-0">
          Commande n° {commande.numero_commande}
        </h2>
        <span className="badge bg-dark">{commande.statut}</span>
      </div>

      <p className="mb-1">
        <strong>Menu :</strong> {commande.menu?.titre}
      </p>
      <p className="mb-1">
        <strong>Date de prestation :</strong>{" "}
        {new Date(commande.date_prestation).toLocaleDateString("fr-FR")}
      </p>
      <p className="mb-1">
        <strong>Heure de livraison :</strong> {commande.heure_livraison}
      </p>
      <p className="mb-1">
        <strong>Nombre de personnes :</strong> {commande.nombre_personne}
      </p>
      <p className="mb-1">
        <strong>Prix du menu :</strong> {commande.prix_menu} €
      </p>
      <p className="mb-1">
        <strong>Livraison :</strong> {commande.prix_livraison} €
      </p>
      <p className="mb-3">
        <strong>Total :</strong> {total.toFixed(2)} €
      </p>

      {peutModifier && (
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-outline-dark">
            Modifier
          </button>
          <button type="button" className="btn btn-outline-danger">
            Annuler
          </button>
        </div>
      )}
    </div>
  );
}
