import React, { useEffect, useState } from "react";

function Tache({ tache }) {
    const [status, setStatus] = useState('')
    const [btnValue, setBtnValue] = useState('')
    const [isTermine, setIsTermine] = useState(true)
    useEffect(() => {
        setStatus(tache.status)
    }, [tache.status])

    function handleClick() {
        switch (status) {
            case 'Non commencée': {
                setStatus('En cours');
                setBtnValue('Commncer');
            }
            case 'En cours': {
                setStatus('Terminée');
                setBtnValue('Marquer comme terminée')
            }
            case 'Terminée': {
                setStatus('Terminée');
                setIsTermine(false);
            }
        }
    }

    return (
        <div className="card p-3 mb-3">
            <h5 className="mb-3">{tache.nom}</h5>

            <p className="mb-1">
                <strong>Date d'échéance:</strong>{tache.echeance}
            </p>

            <p className="mb-3">
                <strong>Status:</strong> {status}
            </p>

            {
                isTermine && <button className="btn btn-warning me-2" onClick={handleClick}>
                    {btnValue}
                </button>
            }

            <button className="btn btn-danger">
                Supprimer
            </button>
        </div>
    );
}

export default Tache;
