import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Tache from './Tache';

function ListeTaches({ taches }) {
    const { state } = useLocation();
    const navigate = useNavigate();

    return (
        <div>
            <h2 className="text-center mb-4">Liste des tâches du projet {state.projet.nom}</h2>
            {
                state.listeTaches.map((t) => {
                    <Tache key={t.id} tache={t} />
                })}
            <Link to="/ajouterTache" className="btn btn-primary mt-3">
                Ajouter une tâche
            </Link>
            <button
                onClick={() => navigate(-1)}
            >Retour</button>
        </div>
    )
}

export default ListeTaches