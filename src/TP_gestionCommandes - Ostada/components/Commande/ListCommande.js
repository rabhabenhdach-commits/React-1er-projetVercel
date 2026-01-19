import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { modifierCommande, supprimerCommande } from '../../redux/Commande/actions'

function ListCommande() {

  const commandes = useSelector((state) => state.commandes)
  const [editId, setEditId] = useState(null)
  const dispatch = useDispatch()

  function supprimer(idCommande) {
    dispatch(supprimerCommande(idCommande))
  }

  function modifier(idCommande) {
    setEditId(idCommande)
  }

  function changerQte(idCommande, newQte) {
    dispatch(modifierCommande(idCommande, Number(newQte)))
  }

  return (
    <div className="mt-4">

      <h4 className="mb-3">Liste des commandes</h4>

      <table className="table table-striped table-bordered align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>Nom</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {commandes.map((cm) => (
            <tr key={cm.idCommande}>
              <td>{cm.nomProduit}</td>
              <td>{cm.prix} DH</td>

              <td>
                {editId === cm.idCommande ? (
                  <input
                    type="number"
                    className="form-control text-center"
                    style={{ width: "90px", margin: "0 auto" }}
                    value={cm.qte}
                    onChange={(e) =>
                      changerQte(cm.idCommande, e.target.value)
                    }
                  />
                ) : (
                  cm.qte
                )}
              </td>

              <td>{cm.prix * cm.qte} DH</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => modifier(cm.idCommande)}
                >
                  Modifier
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => supprimer(cm.idCommande)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="mt-3">
        Total Global :{" "}
        <span className="text-success fw-bold">
          {commandes.reduce((acc, c) => acc + c.prix * c.qte, 0)} DH
        </span>
      </h3>
          <button> Valider </button>
    </div>
  )
}

export default ListCommande
