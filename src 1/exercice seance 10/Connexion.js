import React, { useState } from 'react'

function Connexion() {

  const [id, setId] = useState('');
  const [motpasse, setMotpasse] = useState('');
  const [etat, setEtat] = useState("formulaire"); 
  

  const err = {
    iderr:"Votre identifiant est incorrect.", 
    motpasseerr:"Votre mot de passe est incorrect."
  }

  const user1 = {
    id:"user1",
    motpasse:"user1"
  }


  function handleClick(e){
    e.preventDefault();
    if (id !== user1.id) {
      setEtat("erreurId");
    } else if (motpasse !== user1.motpasse) {
      setEtat("erreurPass");
    } else {
      setEtat("succes");
    }
  }
  if (etat === "succes") {
    return (
      <div>
        <h1>Accueil</h1>
        <p>Bonjour {id}</p>
      </div>
    );
  }


  return (
    
      <div>
      <h1>Connexion</h1>
      <label>
        L'identifiant : 
        <input type='text' onChange={e=>setId(e.target.value)}/>
      </label><br/>
      
       {etat === "erreurId" && (
        <p style={{ color: "red" }}>{err.iderr}</p>
      )}

      <label>
        Mot de passe :
        <input type='password' onChange={e=>setMotpasse(e.target.value)}/>
      </label><br/>

      {etat === "erreurPass" && (
        <p style={{ color: "red" }}>{err.motpasseerr}</p>
      )}

      <button 
          onClick={handleClick}
          style={{backgroundColor:'green'}}>
        Se connecter
      </button>
    </div>
  )
}

export default Connexion