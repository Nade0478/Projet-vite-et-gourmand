import { useState } from "react";
import useFetch from "../../hooks/useFetch";

export default function AvisForm() {
  const { post, loading } = useFetch();
  const [note, setNote] = useState("5");
  const [description, setDescription] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur("");

    try {
      await post("/avis", { note: Number(note), description });
      setEnvoye(true);
    } catch (err) {
      setErreur("Impossible d'envoyer votre avis.");
    }
  };

  if (envoye) {
    return (
      <div className="alert alert-success mb-0" role="status">
        Merci ! Votre avis sera visible après validation par notre équipe.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="note" className="form-label">
          Note (de 1 à 5)
        </label>
        <select
          id="note"
          className="form-select"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="description" className="form-label">
          Commentaire
        </label>
        <textarea
          id="description"
          className="form-control"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      {erreur && (
        <div className="alert alert-danger" role="alert">
          {erreur}
        </div>
      )}

      <button type="submit" className="btn btn-dark" disabled={loading}>
        Envoyer mon avis
      </button>
    </form>
  );
}
