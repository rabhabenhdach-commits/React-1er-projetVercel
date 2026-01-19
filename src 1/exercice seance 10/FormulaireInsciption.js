import React, { useState } from 'react';

function FormulaireInscription() {

  const [form, setForm] = useState({
    id: '',
    motpasse: '',
    Datenaissance: '',
    ville: '',
    genre: '',
    Loisirs: [],
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    if (name === "Loisirs") {
      let newLoisirs = [...form.Loisirs];
      if (checked) newLoisirs.push(value);
      else newLoisirs = newLoisirs.filter(l => l !== value);

      setForm({ ...form, Loisirs: newLoisirs });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleFormulaire(e) {
    e.preventDefault();
    
    setMessage(`Je suis ${form.id} né le ${form.Datenaissance} à ${form.ville} et mes loisirs sont : ${form.Loisirs.join(", ")}`);
  }

  return (
    <div style={{ border:'2px solid grey', padding:'20px', width:"400px", margin:'auto' }}>
      <h1>Inscription</h1>

      <form onSubmit={handleFormulaire}>
        
        <label>L'identifiant :</label><br />
        <input type='text' name="id" value={form.id} onChange={handleChange} /><br /><br/>

        <label>Mot de passe :</label><br />
        <input type='password' name="motpasse" value={form.motpasse} onChange={handleChange} /><br /><br/>

        <label>Date de naissance :</label><br />
        <input type='date' name="Datenaissance" value={form.Datenaissance} onChange={handleChange} /><br /><br/>

        <label>Ville :</label><br />
        <select name="ville" value={form.ville} onChange={handleChange}>
          <option selected>Casablanca</option>
          <option>Berkane</option>
          <option>Oujda</option>
        </select><br /><br/>

        <label>Genre :</label><br />
        <label>
          Homme
          <input type='radio' name="genre" value="Homme" onChange={handleChange} />
        </label>
        <label>
          Femme
          <input type='radio' name="genre" value="Femme" onChange={handleChange} />
        </label><br /><br/>

        <label>Loisirs :</label><br />
        <label>
          Sport
          <input type='checkbox' name="Loisirs" value="Sport" onChange={handleChange} />
        </label>
        <label>
          Lecture
          <input type='checkbox' name="Loisirs" value="Lecture" onChange={handleChange} />
        </label>
        <label>
          Musique
          <input type='checkbox' name="Loisirs" value="Musique" onChange={handleChange} />
        </label><br /><br/>

        <label>Photo :</label><br />
        <input type='file' /><br /><br/>

        <button type='submit' style={{ background:'green', color:"white", padding:"8px" }}>
          S'inscrire
        </button>

      </form>

      {message && (
        <p style={{ marginTop:"20px", fontWeight:"bold" }}>{message}</p>
      )}
    </div>
  );
}

export default FormulaireInscription;
