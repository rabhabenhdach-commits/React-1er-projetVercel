import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import {  ajouterClient,  modifierClient } from '../../redux/Client/actions'
function FormClient({ client, typeForm, setTypeForm }) {
    const [nouveauClient, setNouveauClient] = useState({})
    useEffect(() => {
        setNouveauClient(client)
    }, [client])
    const dispatch = useDispatch()
    function handleSubmit(e) {
        e.preventDefault()
        if (typeForm == 'Ajout')
            dispatch(ajouterClient(nouveauClient))
        else{
            dispatch(modifierClient(nouveauClient))
            setTypeForm('Ajout')
        }
        setNouveauClient({})
    }
    function handleChange(e) {
        const { name, value } = e.target
        setNouveauClient({ ...nouveauClient, [name]: value })
    }
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>
                    {typeForm == 'Ajout' ? 'Ajout d\'un client' : 'Modification d\'un client'}
                </legend>
                <label>
                    <span>ID :</span>
                    <input type="number"
                        name='id'
                        value={nouveauClient.id}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Nom :</span>
                    <input type="text"
                        name='nom'
                        value={nouveauClient.nom}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Prénom :</span>
                    <input type="text"
                        name='prenom'
                        value={nouveauClient.prenom}
                        onChange={handleChange} />
                </label><br />
                <label>
                    <span>Genre :</span>
                    <input type="radio"
                        name='genre'
                        value='F'
                        checked={nouveauClient.genre == 'F'}
                        onChange={handleChange} />F
                    <input type="radio"
                        name='genre'
                        value='M'
                        checked={nouveauClient.genre == 'M'}
                        onChange={handleChange} />M
                </label><br />
                <label>
                    <span>Tel :</span>
                    <input type="tel"
                        name='tel'
                        value={nouveauClient.tel}
                        onChange={handleChange} />
                </label><br />
                <button className='btn btn-success'>
                    {typeForm == 'Ajout' ? 'Ajouter' : 'Sauvegarder'}
                </button>
                <button type='reset' className='btn btn-secondary'
                    onClick={() => { setTypeForm('Ajout'); setNouveauClient({}) }}
                >
                    Annuler
                </button>
            </fieldset>
        </form>)
}

export default FormClient