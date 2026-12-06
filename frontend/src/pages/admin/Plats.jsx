import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PlatList from "../../components/plats/PlatList";
import PlatEditor from "../../components/plats/PlatEditor";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

const toList = (json) =>
  Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];

export default function Plats() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const [regimes, setRegimes] = useState([]);
  const [allergenes, setAllergenes] = useState([]);
  const { pathname } = useLocation();

  const token = localStorage.getItem("auth_token");
  const headers = { Authorization: `Bearer ${token}` };

  const retour = pathname.startsWith("/salarie")
    ? "/salarie"
    : "/admin/dashboard";

  useEffect(() => {
    const charger = async () => {
      const r = await fetch(`${API_URL}/regimes`, { headers });
      setRegimes(toList(await r.json()));
      const a = await fetch(`${API_URL}/allergenes`, { headers });
      setAllergenes(toList(await a.json()));
    };
    charger();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const creerPlat = async (valeurs) => {
    try {
      const response = await fetch(`${API_URL}/plats`, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(valeurs),
      });
      console.log("POST plat", response.status); // à supprimer ensuite
      if (!response.ok) throw new Error("Erreur " + response.status);

      setToast({ message: "Plat créé", type: "success" });
      setOpen(false);
      setRefresh((r) => r + 1);
    } catch (e) {
      setToast({ message: "La création a échoué", type: "danger" });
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
          <h1 className="fw-bold">Plats</h1>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Ajouter
          </Button>
        </div>

        <PlatList key={refresh} />

        <Modal open={open} onClose={() => setOpen(false)} title="Créer un plat">
          <PlatEditor
            regimes={regimes}
            allergenes={allergenes}
            onSubmit={creerPlat}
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
