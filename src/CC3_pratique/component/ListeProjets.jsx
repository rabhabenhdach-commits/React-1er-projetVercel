import React from 'react'
import { etatInitial } from './etatInitial'
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { SupprimerProjet } from '../redux/action';


function ListeProjets() {
    const navigate = useNavigate();
    const projets = useSelector((state)=> state.projets)
    const dispatch = useDispatch()


    return (
        <div className="container mt-4">
            
            <table className="table  table-hover table-striped">
                <caption className="text-center mb-4">Liste des projets {projets.length}</caption>

                <thead className="bg-primary text-white text-center ">
                    <tr >
                        <th className='bg-info'>Nom du projet</th>
                        <th className='bg-info'>Date de création</th>
                        <th className='bg-info'>Date de fin</th>
                        <th className='bg-info'>Nombre de tâches</th>
                        <th className='bg-info'>Durée (jours)</th>
                        <th className='bg-info'>Temps restant (jours)</th>
                        <th className='bg-info'>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {etatInitial.projets.map((p) => (
                        <tr key={p.id} className="text-center">
                            <td>{p.nom}</td>
                            <td>{p.dateDeCreation}</td>
                            <td>{p.dateFin}</td>
                            <td>{p.taches.length}</td>
                            <td>{(new Date(p.dateFin) - new Date(p.dateDeCreation)) / (1000 * 60 * 60 * 24)}</td>
                            <td>{Math.floor((new Date(p.dateFin) - new Date()) / (1000 * 60 * 60 * 24))}</td>

                            <td>
                                <Link
                                    to={`/modifier/${p.id}`}
                                    className="btn btn-success btn-sm me-2"
                                >
                                    Modifier
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm me-2"
                                  onClick={() => dispatch(SupprimerProjet(p.id))}
                                >
                                    Supprimer
                                </button>

                                <Link
                                    to={`/projet/${p.id}/listeTaches`}
                                    state={{ listeTache: p.taches, projet: p }}
                                    className="btn btn-info btn-sm me-2"
                                >
                                    Afficher les taches
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default ListeProjets