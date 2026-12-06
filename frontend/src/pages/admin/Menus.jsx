import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuList from "../../components/menus/MenuList";
import MenuEditor from "../../components/menus/MenuEditor";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function Menus() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const { pathname } = useLocation();

  // Le même composant sert pour /admin/menus et /salarie/menus
  const retour = pathname.startsWith("/salarie") ? "/salarie" : "/admin";

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Link to={retour} className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Menus</h1>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Ajouter
          </Button>
        </div>

        {/* Liste des menus */}
        <MenuList key={refresh} />

        {/* Modal création */}
        <Modal open={open} onClose={() => setOpen(false)} title="Créer un menu">
          <MenuEditor
            onSubmit={() => {
              setToast({ message: "Menu créé", type: "success" });
              setOpen(false);
              setRefresh((r) => r + 1);
            }}
          />
        </Modal>

        {/* Toast */}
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
