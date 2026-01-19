import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from './OrdinateursRoutage';

function Ordinateur() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  

  return (
    <div>
      <h1>{product.name}</h1>

      <img src={`/images/image${product.id}.png`} />

      <p>{product.price}</p>

      <Link to="/">Aller vers la page d'accueil</Link>
    </div>
  );
}

export default Ordinateur;
