import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function ListCommandes() {

    const commandes = useSelector((state)=> state.commandes) || []

    return (
        <div className="container mt-4">

            <h3 className="mb-4">Liste des commandes</h3>

            <table className="table table-bordered table-striped text-center align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>ID Commande</th>
                        <th>Client</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Afficher</th>
                    </tr>
                </thead>

                <tbody>
                    {commandes.map((cm) => (
                        <tr key={cm.idCommande}>
                            <td>{cm.idCommande}</td>
                            <td>{cm.client}</td>
                            <td>{new Date().toLocaleDateString()}</td>
                            <td>{cm.prix * cm.qte}</td>
                            <td>
                                <Link to={`/detailCommande/${cm.idCommande}`}>
                                    <button className="btn btn-primary btn-sm">
                                        Détails
                                    </button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="text-end mt-3">
                <Link to="/ajouterCommande">
                    <button className="btn btn-success">
                        Ajouter Commande
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default ListCommandes
