import React, { useState } from "react";
import { Link } from "react-router-dom";
import ThemeList from "../../components/themes/ThemeList";
import ThemeEditor from "../../components/themes/ThemeEditor";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function Themes() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [refresh, setRefresh] = useState(0);

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to="/admin" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Thèmes</h1>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Ajouter
          </Button>
        </div>

        <ThemeList key={refresh} />

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Créer un thème"
        >
          <ThemeEditor
            onSubmit={() => {
              setToast({ message: "Thème créé", type: "success" });
              setOpen(false);
              setRefresh((r) => r + 1);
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
