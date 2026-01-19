import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function AjouterTache() {
    const [nomTache, setNomTache] = useState("");
    const [echeance, setEcheance] = useState("");
    const navigate = useNavigate();

    const handleAjouter = (e) => {
        e.preventDefault();


    };
    return (

        <div className="card p-3" style={{ maxWidth: "400px" }}>
            <h5 className="card-title mb-3">Ajouter une tâche</h5>
            <form onSubmit={handleAjouter}>
                <div className="mb-3">
                    <label htmlFor="nomTache" className="form-label">
                        Nom de la tâche :
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="nomTache"
                        value={nomTache}
                        onChange={(e) => setNomTache(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="echeance" className="form-label">
                        Échéance :
                    </label>
                    <input
                        type="date"
                        className="form-control"
                        id="echeance"
                        value={echeance}
                        onChange={(e) => setEcheance(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-success me-2">
                    Ajouter
                </button>
                <button
                    type="reset"
                    className="btn btn-secondary"
                    onClick={() => navigate(-1)}
                >
                    Annuler
                </button>
            </form>
        </div>
    )
}

export default AjouterTache