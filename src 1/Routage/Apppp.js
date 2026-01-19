// App.jsx
import React from "react";

function Profil({ nom, age }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h2>الاسم: {nom}</h2>
      <p>العمر: {age}</p>
    </div>
  );
}

function ListeProfils() {
  const utilisateurs = [
    { nom: "أحمد", age: 25 },
    { nom: "فاطمة", age: 30 },
    { nom: "سعيد", age: 22 },
  ];

  return (
    <div>
      {utilisateurs.map((user, index) => (
        <Profil key={index} nom={user.nom} age={user.age} />
      ))}
    </div>
  );
}

function Apppp() {
  return (
    <div>
      <h1>قائمة المستخدمين</h1>
      <ListeProfils />
    </div>
  );
}

export default Apppp;
