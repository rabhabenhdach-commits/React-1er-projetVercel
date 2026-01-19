import React from 'react'

// ila brina n affichiw ghir smya dyal l produit
function Produit(props) {
  return (
    <div>
        <ul>
            <h3>{props.Designation}</h3>
            <li>Prix :{props.Prix}</li> 
            <li>Categorie :{props.Categorie}</li>
            <li>Quantite : {props.Quantite}</li>
        </ul>
    </div>
  )
}

export default Produit