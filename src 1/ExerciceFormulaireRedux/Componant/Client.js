import React from "react";

function Client({ clients, onEditRequest, onDelete }) {
  return (
    <div>
      <h2>Liste des Clients</h2>

      {clients.length === 0 && <p>Aucun client ajouté.</p>}

      <ul>
        {clients.map((c) => (
          <tr key={c.id} style={{ marginBottom: "10px" }}>
            <td><strong>{c.nom}</strong> </td>
            <td>{c.ville}  </td> 
            <td>{c.telephone}</td> 
             <td>
            
            <button onClick={() => onEditRequest(c)}>Modifier</button>
           
            <button onClick={() => onDelete(c.id)}>Supprimer</button></td>
          </tr>
        ))}
      </ul>
    </div>
  );
}

export default Client;
