import React from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"

function DetailCommande() {
     const { idCommande } = useParams()

  const commandes = useSelector((state) => state.commandes)


  const commande = commandes.find((c) => c.idCommande === Number(idCommande))

  return (
    <div className="container mt-4">

      <div className="card shadow p-4">

        <h3 className="mb-4">Détail de la commande {commande.idCommande}</h3>

        <div className="row mb-3">
          <div className="col-md-6">
            <h5>Client :</h5>
            <p className="fw-bold">{commande.client}</p>
          </div>

          <div className="col-md-6">
            <h5>Date :</h5>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <hr />

        <h4 className="mt-3">Produit</h4>

        <table className="table table-bordered text-center mt-3">
          <thead className="table-light">
            <tr>
              <th>Nom du produit</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{commande.nomProduit}</td>
              <td>{commande.prix} DH</td>
              <td>{commande.qte}</td>
              <td>{commande.prix * commande.qte} DH</td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-end mt-4">
          Total : <span className="text-success fw-bold">
            {commande.prix * commande.qte} DH
          </span>
        </h3>

      </div>
    </div>
  )
}

export default DetailCommande
