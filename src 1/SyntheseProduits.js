import React from 'react'

const produits = [
    { Designation: "Produit AA", Prix: 150, Categorie: "Cat1", Quantite: 25 },
    { Designation: "Produit BB", Prix: 75, Categorie: "Cat2", Quantite: 14 },
];

function SyntheseProduits() {
  return (
    <div>
        <table border="1" cellPadding="8" cellSpacing="0">
            <thead>
                <tr>
                    <th>Produit</th>
                    <th>Prix unitaire</th>
                    <th>Quantité</th>
                    <th>Total</th>
                    <th>Total général</th>
                </tr>
            </thead>
            <tbody>
                {produits.map((p, index) => (
                <tr key={index}>
                    <td>{p.Designation}</td>
                    <td>{p.Prix} DH</td>
                    <td>{p.Quantite}</td>
                    <td>{p.Prix * p.Quantite} DH</td>
                    <td>{
                  produits.reduce((s, p) => s + (p.Quantite), 0)
                } </td>
                </tr>
                ))}
            </tbody>
      </table>
    </div>
  )
}

export default SyntheseProduits