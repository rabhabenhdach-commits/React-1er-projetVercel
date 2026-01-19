import React from 'react'

function Utilisateur({users}) {
  return (
   <>
    {   users.map(user=>(
        <div key={user.id} style={{border:'1px solid black',backgroundColor:'greenyellow',margin:'20px'}}>
            <h2 style={{color:'red'}}>
                id : {user.id}
            </h2>
            <h2 style={{color:'red'}}>
                Nom : {user.name}
            </h2>
            <h2>
                Email : {user.email}
            </h2>
            <h2>
                Ville : {user.address.city}
            </h2>
        </div>
        ))
    }
    </> 
  )
}

export default Utilisateur