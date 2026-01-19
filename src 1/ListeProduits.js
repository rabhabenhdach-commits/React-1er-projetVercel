import React from 'react'
import Produit from './Produit';

const produits = [
    { Designation: "Produit AA", Prix: 150, Categorie: "Cat1", Quantite: 25 },
    { Designation: "Produit BB", Prix: 75, Categorie: "Cat2", Quantite: 14 },
];

function ListeProduits() {
  return (
    <div><h1>Q 2:</h1>
        <h2>Afficher la liste des produits : ({produits.length})</h2>
    {
    produits.map((p, index) =>
    (
        <Produit
          key={index}
          Designation={p.Designation}
          Prix={p.Prix}
          Categorie={p.Categorie}
          Quantite={p.Quantite}
        />
    )            )
    }
    </div>
  )
}

export default ListeProduits