import React, { useEffect, useState } from 'react'
import Utilisateur from './Utilisateur'
import axios from 'axios';

function Utilisateurs() {
    const [users, setUsers] = useState([]);
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res)=>setUsers(res.data))
        .catch((err)=>console.log(err)
        )
    },[])
  return (
    <div>
        <h1>nombre d'utilisateur : {users.length}</h1>
        <Utilisateur users={users}/>
    </div>
  )
}

export default Utilisateurs