import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ajouterCommande } from '../../redux/Commande/actions'
import ListCommande from './ListCommande'

function FormCommande() {

  const clients = useSelector((state) => state.clients)
  const produits = useSelector((state) => state.produits)
  const commandes = useSelector((state) => state.commandes)

  const dispatch = useDispatch()

  const [commande, setCommande] = useState({
    client: "",
    produit: "",
    qte: 1,
    prix: 0,
    nomProduit: "",
    idCommande: 0
  })

  function handleChange(e) {
    const { name, value } = e.target

    let produitPrix = commande.prix
    let nomProduit = commande.nomProduit

    if (name === "produit") {
      const found = produits.find((p) => p.nom === value)
      if (found) {
        produitPrix = found.prix
        nomProduit = found.nom
      }
    }

    const newId =
      commandes.length > 0
        ? commandes.at(-1).idCommande + 1
        : 1

    setCommande({
      ...commande,
      [name]: value,
      prix: produitPrix,
      nomProduit: nomProduit,
      idCommande: newId
    })
  }

  function handelClick(e) {
    e.preventDefault()
    dispatch(ajouterCommande(commande))
  }

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-4">Ajouter une commande</h3>
        <form className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Client</label>
            <input
              list="clients"
              name="client"
              className="form-control"
              onChange={handleChange}
            />
            <datalist id="clients">
              {clients.map((c) =>
                <option
                  key={c.id}
                  value={c.nom + " " + c.prenom}
                />
              )}
            </datalist>
          </div>
          <div className="col-md-6">
            <label className="form-label">Produit</label>
            <input
              list="produits"
              name="produit"
              className="form-control"
              onChange={handleChange}
            />
            <datalist id="produits">
              {produits.map((p) =>
                <option key={p.id} value={p.nom} />
              )}
            </datalist>
          </div>
          <div className="col-md-4">
            <label className="form-label">Quantité</label>
            <input
              type="number"
              name="qte"
              className="form-control"
              defaultValue={1}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Prix unitaire</label>
            <input
              type="text"
              className="form-control"
              value={commande.prix}
              disabled
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Total</label>
            <input
              type="text"
              className="form-control"
              value={commande.prix * commande.qte}
              disabled
            />
          </div>
          <div className="col-12 mt-3">
            <button
              className="btn btn-success"
              onClick={handelClick}
            >
              Ajouter
            </button>
          </div>

        </form>
      </div>

      <div className="mt-4">
        <ListCommande />
      </div>

    </div>
  )
}

export default FormCommande
