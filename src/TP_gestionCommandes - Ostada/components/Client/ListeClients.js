import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {  supprimerClient } from '../../redux/Client/actions'

function ListeClients({setClient,setTypeForm}) {
    const clients = useSelector((state) => state.clients)
    const dispatch=useDispatch()
    function handleClickSupprimer(id){
        window.confirm('Supprimer ???') && dispatch(supprimerClient(id))
    }
    function handleClickModifier(client){
        setClient(client)
        setTypeForm('Modifiaction')
    }
    return (
        <table className='table table-bordered table-striped'>
            <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Genre</th>
                <th>Tel</th>
                <th colSpan='2'>Actions</th>
            </tr>
            {
                clients.map((c) =>
                    <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.nom}</td>
                        <td>{c.prenom}</td>
                        <td>{c.genre}</td>
                        <td>{c.tel}</td>
                        <td>
                            <button 
                            className='btn btn-success'
                            onClick={()=>handleClickModifier(c)}>
                                Modifier
                            </button>
                        </td>
                        <td>
                            <button 
                            className='btn btn-danger'
                            onClick={()=>handleClickSupprimer(c.id)}>
                                Supprimer
                            </button>
                        </td>
                    </tr>
                )
            }
        </table>
    )
}

export default ListeClients