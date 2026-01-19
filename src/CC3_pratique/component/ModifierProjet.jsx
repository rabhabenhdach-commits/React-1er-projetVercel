import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { sModifierProjeta } from "../redux/action";

function ModifierProjet() {
    const [Nprojet, setNprojet] = useState({});
    const { idprojet } = useParams();
    const navigate = useNavigate();
    const projet = useSelector((state)=>state.projets.find(p => p.id == idprojet))
    const dispatch = useDispatch()
    

    useEffect(
        ()=>{
            setNprojet(projet)
        },[idprojet]
    )
    if(!projet){
        return (
            <p className="alert alert-danger">Errr</p>
        )
    }
    function handleChange(event) {
        const { name, value } = event.target;
        setNprojet({ ...Nprojet, [name]: value, });
    }
    function handleClick(event) {
        event.preventDefault();
        dispatch(sModifierProjeta(Nprojet))
        navigate(-1)
        if (projet.nom === "" || projet.dateCreation === "" || projet.dateFin === "") {
            alert("Veuillez remplir tous les champs obligatoires.");
            return;
        } else {
            if (new Date(projet.dateCreation) > new Date(projet.dateFin)) {
                alert("La date de création ne peut pas être postérieure à la date de fin.");
                return;
            }
        }
    }


    return (
        <div className="container mt-4">
            <div className="card p-4">
                <h3>Modifier le projet</h3>

                <form className="mt-3" onSubmit={handleClick}>

                    <div className="mb-3">
                        <label className="form-label">ID du projet :</label>
                        <input
                            type="text"
                            className="form-control"
                            value={idprojet}
                            readOnly
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Nom du projet :</label>
                        <input
                            type="text"
                            className="form-control"
                            name="nom"
                            value={Nprojet?.nom || ''
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Date de création :</label>
                        <input
                            type="date"
                            className="form-control"
                            name="dateCreation"
                            value={Nprojet?.dateDeCreation  || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Date de fin :</label>
                        <input
                            type="date"
                            className="form-control"
                            name="dateFin"
                            value={Nprojet?.dateFin || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" 
                    
                    className="btn btn-success me-2">
                        Sauvegarder
                    </button>

                    <button className="btn btn-danger"
                            onClick={()=> navigate(-1)}
                            >
                        Annuler
                    </button>

                </form>
            </div>
        </div>
    );
}

export default ModifierProjet;
