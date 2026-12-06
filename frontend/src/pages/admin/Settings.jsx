import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function Settings() {
  return (
    <>
      <Navbar />

      <div className="container my-4">
        <Link to="/admin" className="btn btn-outline-secondary btn-sm mb-3">
          ← Retour au tableau de bord
        </Link>

        <h1 className="fw-bold mb-4">Paramètres</h1>

        <p className="text-muted">
          Ici, tu pourras gérer les paramètres de ton application (couleurs,
          logo, configuration API, etc.).
        </p>
      </div>

      <Footer />
    </>
  );
}
