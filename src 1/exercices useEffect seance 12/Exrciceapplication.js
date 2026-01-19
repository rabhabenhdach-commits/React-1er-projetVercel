    import React, { useEffect, useState } from 'react'

function Exrciceapplication() {

    const [nom, setNom] = useState('---');
    const [prenom, setPrenom] = useState('---');
    const [age, setAge] = useState(0);


    useEffect(function(){document.title = nom+" "+prenom},[nom,prenom]);

  return (
    <div>
        <label>
            nom : <input type='text' value={nom} onChange={(e)=>setNom(e.target.value)} />
        </label>
        <label>
            prenom : <input type='text' value={prenom} onChange={(e)=>setPrenom(e.target.value)} />
        </label>
        <label>
            age : <input type='number' value={age} onChange={(e)=>setAge(e.target.value)} />
        </label><br />

        <h2>Salutation</h2>
            <p>Salut {nom} {prenom} votre age est : {age}</p>

    </div>
  )
}

export default Exrciceapplication