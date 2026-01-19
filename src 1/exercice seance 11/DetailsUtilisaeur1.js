import React, { useEffect, useState } from 'react'
import Utilisateur from './Utilisateur'
import axios from 'axios';

function DetailsUtilisaeur1() {
    const [user, setUser] = useState([]);
    const [id, setId] = useState('');
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res)=>setUser(res.data))
        .catch((err)=>console.log(err))
    },[id])

    const selectedUser = user.filter(u => u.id === Number(id));
  return (
    <div>
        <h1>Details Utilisateur</h1>
        <label>
            donner le id : 
            <input  type='number'
                onChange={(e)=>setId(e.target.value)}
            />
            
        </label><br/>
        { id && selectedUser.length > 0 ? 
          <Utilisateur users={selectedUser}/> 
        : id ? 
          <p>aucun utilisateur trouvé</p>
        :
          <p>svp choisir un id valide!!!</p>
      }
    </div>
  )
}

export default DetailsUtilisaeur1