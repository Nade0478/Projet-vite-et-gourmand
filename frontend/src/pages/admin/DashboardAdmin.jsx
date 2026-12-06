import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default function DashboardAdmin() {
  return (
    <>
      <Navbar />

      <div className="container my-4">
        <h1 className="fw-bold mb-4">Tableau de bord administrateur</h1>

        <div className="row g-4 mb-4">
          <div className="col-12 col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h2 className="fs-5 fw-semibold">Menus</h2>
                <p className="fs-2 fw-bold mt-2">12</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h2 className="fs-5 fw-semibold">Plats</h2>
                <p className="fs-2 fw-bold mt-2">34</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h2 className="fs-5 fw-semibold">Commandes</h2>
                <p className="fs-2 fw-bold mt-2">8</p>
              </div>
            </div>
          </div>
        </div>

        <nav aria-label="Sections de l'espace administrateur">
          <div className="d-flex flex-wrap gap-2">
            <Link to="/admin/menus" className="btn btn-dark">
              Menus
            </Link>
            <Link to="/admin/plats" className="btn btn-dark">
              Plats
            </Link>
            <Link to="/admin/regimes" className="btn btn-dark">
              Régimes
            </Link>
            <Link to="/admin/allergenes" className="btn btn-dark">
              Allergènes
            </Link>
            <Link to="/admin/themes" className="btn btn-dark">
              Thèmes
            </Link>
            <Link to="/admin/users" className="btn btn-dark">
              Utilisateurs
            </Link>
            <Link to="/admin/settings" className="btn btn-dark">
              Paramètres
            </Link>
            <Link to="/salarie" className="btn btn-outline-dark">
              Espace salarié
            </Link>
          </div>
        </nav>
      </div>

      <Footer />
    </>
  );
}
