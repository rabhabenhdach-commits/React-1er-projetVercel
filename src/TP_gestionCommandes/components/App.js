import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import AppClient from './Client/AppClient'
import AppProduit from './Produit/AppProduit'
import AppCommande from './Commande/AppCommande'
import FormCommande from './Commande/FormCommande'
import DetailCommande from './Commande/DetailCommande'


function App() {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container-fluid">

          <Link className="navbar-brand" to="/">Gestion</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">

              <li className="nav-item">
                <Link className="nav-link" to="/clients">Clients</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/produits">Produits</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/commandes">Commandes</Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>

          <Route path="/clients" element={<AppClient />} />
          <Route path="/produits" element={<AppProduit />} />
          <Route path="/commandes" element={<AppCommande />} />
          <Route path="/ajouterCommande" element={<FormCommande />} />
          <Route path="/detailCommande/:idCommande" element={<DetailCommande />} />




        </Routes>
      </div>

    </div>
  )
}

export default App