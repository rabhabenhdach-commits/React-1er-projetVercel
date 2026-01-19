import React from 'react';
import { Link } from 'react-router-dom';
const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    width: "400px",
    
  },
  img: {
    width: "100%",
    height: "202px",
    objectFit: "cover"
  },
  btn: {
    padding: "6px 10px",
    cursor: "pointer"
  }
};
export const products = [
  { id: 1, name: "PC Portable Gamer HP VICTUS", price: "7490 DH" },
  { id: 2, name: "PC Portable Gamer HP VICTUS", price: "2190 DH" },
  { id: 3, name: "Pc Portable Chromebook Acer", price: "3640 DH" },
  { id: 4, name: "PC Portable - HUAWEI", price: "1270 DH" },
];

function OrdinateursRoutage() {   
  return (
    <div>
      <h1>Ordinateurs portables</h1>

      <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: "20px" }}>
        {products.map(p => (
          <li key={p.id} style={styles.card}>
            <img
              src={`/images/image${p.id}.png`}
              style={styles.img}
            />
            <p>{p.name}</p>
            <p>{p.price}</p>
           
               <Link to={`/Ord/${p.id}`}>
  <button style={styles.btn}>Ajouter au panier</button>
</Link>

                
          </li>
        ))}
      </ul>
    </div>
  );
}



export default OrdinateursRoutage;
