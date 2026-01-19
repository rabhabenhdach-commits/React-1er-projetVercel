import axios from 'axios';
import React, { useEffect, useState } from 'react'

function DetailsUtilisateur() {
  const [id, setId] = useState('');
  const [user, setUser] = useState({});
 
  useEffect(() => {
    if (id) {
      axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => setUser(res.data))
        .catch((err) => console.log(err));
    } else {
        
      setUser(null);
      return;
    }
  }, [id]);
 
  return (
    <div style={{ margin: "20px" }}>
      <h2>Détails utilisateur</h2>
      <label>
        donner le id :
        <input type="number" value={id} onChange={(e) => setId(e.target.value)} />
      </label>
 
    { id &&
      user && (
        <div
        style={{backgroundColor: "lightgreen",marginTop: "20px",padding: "15px",borderRadius: "5px"}}
        >
          <p>
            <h4>id:</h4> {user.id} <h4>nom:</h4> {user.name}
          </p>
          <p>
            <h4>email:</h4> {user.email}
          </p>
          <p>
            <h4>telephone:</h4> {user.phone}
          </p>
          <p>
            <h4>site web:</h4> {user.website}
          </p>
          <p>
            <h4>rue :</h4> {user.address?.street}
          </p>
          <p>
            <h4>ville :</h4> {user.address?.city}
          </p>
        </div>
      )
    }
    </div>
    )
}

export default DetailsUtilisateur