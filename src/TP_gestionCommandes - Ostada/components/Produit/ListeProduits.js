import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {  supprimerProduit } from '../../redux/Produit/actions'

function ListeProduits({setProduit,setTypeForm}) {
    const produits = useSelector((state) => state.produits)
    const dispatch=useDispatch()
    function handleClickSupprimer(id){
        window.confirm('Supprimer ???') && dispatch(supprimerProduit(id))
    }
    function handleClickModifier(produit){
        setProduit(produit)
        setTypeForm('Modifiaction')
    }
    return (
        <table className='table table-bordered table-striped'>
            <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th colSpan='2'>Actions</th>
            </tr>
            {
                produits.map((p) =>
                    <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.nom}</td>
                        <td>{p.prix}</td>
                        <td>{p.quantite}</td>
                        <td>
                            <button 
                            className='btn btn-success'
                            onClick={()=>handleClickModifier(p)}>
                                Modifier
                            </button>
                        </td>
                        <td>
                            <button 
                            className='btn btn-danger'
                            onClick={()=>handleClickSupprimer(p.id)}>
                                Supprimer
                            </button>
                        </td>
                    </tr>
                )
            }
        </table>
    )
}

export default ListeProduits