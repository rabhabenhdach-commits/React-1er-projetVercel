import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import {  ajouterProduit,  modifierProduit } from '../../redux/Produit/actions'
function FormProduit({ produit, typeForm, setTypeForm }) {
    const [nouveauProduit, setNouveauProduit] = useState({})
    useEffect(() => {
        setNouveauProduit(produit)
    }, [produit])
    const dispatch = useDispatch()
    function handleSubmit(e) {
        e.preventDefault()
        if (typeForm == 'Ajout')
            dispatch(ajouterProduit(nouveauProduit))
        else{
            dispatch(modifierProduit(nouveauProduit))
            setTypeForm('Ajout')
        }
        setNouveauProduit({})
    }
    function handleChange(e) {
        const { name, value } = e.target
        setNouveauProduit({ ...nouveauProduit, [name]: value })
    }
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>
                    {typeForm == 'Ajout' ? 'Ajout d\'un produit' : 'Modification d\'un produit'}
                </legend>
                <label>
                    <span>ID :</span>
                    <input type="number"
                        name='id'
                        value={nouveauProduit?.id}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Nom :</span>
                    <input type="text"
                        name='nom'
                        value={nouveauProduit?.nom}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Prix :</span>
                    <input type="prix"
                        name='prix'
                        value={nouveauProduit?.prix}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Quantité :</span>
                    <input type="number"
                        name='quantite'
                        onChange={handleChange} />
                </label><br />
               
                <button className='btn btn-success'>
                    {typeForm == 'Ajout' ? 'Ajouter' : 'Sauvegarder'}
                </button>
                <button type='reset' className='btn btn-secondary'
                    onClick={() => { setTypeForm('Ajout'); setNouveauProduit({}) }}
                >
                    Annuler
                </button>
            </fieldset>
        </form>)
}

export default FormProduit