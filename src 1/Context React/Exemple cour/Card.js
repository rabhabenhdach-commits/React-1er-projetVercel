import React, { useContext } from "react";
import { UserContext } from "./App";

function Card() {
  const user = useContext(UserContext);

  if (!user) return <p>Aucun utilisateur trouvé.</p>; // ✅ تجنب الخطأ لو undefined

  return (
    <div className="card" style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px", width: "250px" }}>
      <h2>Carte Utilisateur</h2>
      <p><strong>Nom :</strong> {user.name}</p>
      <p><strong>Rôle :</strong> {user.role}</p>
    </div>
  );
}

export default Card;
