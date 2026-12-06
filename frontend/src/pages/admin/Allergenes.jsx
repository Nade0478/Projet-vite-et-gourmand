import React, { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import AllergeneList from "../../components/allergenes/AllergeneList";
import AllergeneEditor from "../../components/allergenes/AllergeneEditor";

export default function Allergenes() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/admin" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Allergènes</h1>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Ajouter
          </Button>
        </div>

        <AllergeneList />

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Ajouter un allergène"
        >
          <AllergeneEditor
            onSubmit={() => {
              setToast({ message: "Allergène ajouté", type: "success" });
              setOpen(false);
            }}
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
