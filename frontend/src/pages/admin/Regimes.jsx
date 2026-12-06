import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import Loader from "../../components/ui/Loader";
import RegimeList from "../../components/regimes/RegimeList";
import RegimeEditor from "../../components/regimes/RegimeEditor";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function Regimes() {
  const { data, loading, error, get, post, put, del } = useFetch();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);
  const { pathname } = useLocation();

  const retour = pathname.startsWith("/salarie") ? "/salarie" : "/admin";
  const regimes = Array.isArray(data) ? data : data?.data ?? [];

  useEffect(() => {
    get("/regimes");
  }, [get]);

  const ouvrirCreation = () => {
    setSelected(null);
    setOpen(true);
  };

  const ouvrirModification = (regime) => {
    setSelected(regime);
    setOpen(true);
  };

  const enregistrer = async (valeurs) => {
    try {
      if (selected) {
        await put(`/regimes/${selected.id}`, valeurs);
        setToast({ message: "Régime modifié", type: "success" });
      } else {
        await post("/regimes", valeurs);
        setToast({ message: "Régime créé", type: "success" });
      }
      setOpen(false);
      setSelected(null);
      get("/regimes");
    } catch (e) {
      setToast({ message: "L'enregistrement a échoué", type: "danger" });
    }
  };

  const supprimer = async (id) => {
    if (!window.confirm("Supprimer ce régime ?")) return;
    try {
      await del(`/regimes/${id}`);
      setToast({ message: "Régime supprimé", type: "success" });
      get("/regimes");
    } catch (e) {
      setToast({ message: "La suppression a échoué", type: "danger" });
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to={retour} className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Régimes</h1>
          <Button variant="primary" onClick={ouvrirCreation}>
            Ajouter
          </Button>
        </div>

        {error && (
          <div className="alert alert-danger">
            Impossible de récupérer les régimes.
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <RegimeList
            regimes={regimes}
            onEdit={ouvrirModification}
            onDelete={supprimer}
          />
        )}

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={selected ? "Modifier le régime" : "Créer un régime"}
        >
          <RegimeEditor
            key={selected?.id || "nouveau"}
            regime={selected}
            onSubmit={enregistrer}
          />
        </Modal>

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
      <Footer />
    </>
  );
}
