import React, { useState } from 'react'

function ExerciceCC2() {
    const [champs, setChamps] = useState({ loisirs: [] })
    const [isClicked, setIsclicked] = useState(false)
    function handleSubmit(e) {
        e.preventDefault();
        setIsclicked(true)


    }

    function handleReset() {
        setChamps({})
        setIsclicked(false)

    }
    function handleChange(e) {
        const { name, value, checked } = e.target;

        let newChamps = { loisirs: [] };
        if (name != 'loisirs') {
            newChamps = { ...champs, [name]: value };
        }
        else {
            if (checked)
                newChamps = { ...champs, loisirs: [...champs.loisirs, value] }
            else
                newChamps = { ...champs, loisirs: champs.loisirs.filter((l) => l != value) }
        }
        setChamps(newChamps);
        console.log(newChamps);
        setIsclicked(false)

    }
    return (
        <div>
            <form onSubmit={handleSubmit} onReset={handleReset}>
                <h2>Inscription</h2>

                <label>L'identifiant
                    <input type="text" name="identifiant" value={champs?.identifiant || ''} onChange={handleChange} />
                </label><br /><br />
                <label>Mot de passe
                    <input type="password" name="motdepasse" value={champs?.motdepasse || ''} onChange={handleChange} />
                </label>
                <br /><br />
                <label>Date de naissance
                    <input type="date" name="date_naissance" value={champs?.date_naissance || ''} onChange={handleChange} />
                </label>
                <br /><br />

                <label>Ville
                    <select name="ville" onChange={handleChange}>
                        <option value="casablanca">Casablanca</option>
                        <option value="rabat">Rabat</option>
                        <option value="marrakech">Marrakech</option>
                        <option value="tanger">Tanger</option>
                    </select>
                </label>
                <br /><br />

                <label>Genre
                    <input type="radio" name="genre" value="homme" onChange={handleChange} /> Homme
                    <input type="radio" name="genre" value="femme" onChange={handleChange} /> Femme
                </label>
                <br /><br />

                <label>Loisirs
                    <input type="checkbox" name="loisirs" value="sport" onChange={handleChange} /> Sport
                    <input type="checkbox" name="loisirs" value="lecture" onChange={handleChange} /> Lecture
                    <input type="checkbox" name="loisirs" value="musique" onChange={handleChange} /> Musique
                </label>
                <br /><br />

                <label>Photo
                    <input type="file" name="photo" onChange={handleChange} />
                </label>
                <br /><br />

                <button type="submit">S'inscrire</button>
                <button type="reset">Annuler</button>

            </form>


            {
                isClicked &&
                <p> Je suis {champs?.identifiant} né le {champs?.date_naissance} à {champs?.ville} et mes loisirs sont :
                    {champs?.loisirs?.join(', ')} </p>
                   
            }
        </div>
    )
}

export default ExerciceCC2