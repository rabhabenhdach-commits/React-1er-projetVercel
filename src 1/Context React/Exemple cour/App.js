import React, { createContext, useState } from "react";
import Card from "./Card";

export const UserContext = createContext();

function App() {
  const [user, setUser] = useState({ name: "Rabha", role: "Développeuse" });

  function ChangeCard(){
    setUser({ name: "Nada", role: "Fourmateur" })
  }


  return (
    <UserContext.Provider value={user}>
      <div className="App">
        <h1>Bienvenue dans l'application React</h1>
        <Card />
        <button 
          onClick={ChangeCard}
        >Change Card</button>
      </div>
    </UserContext.Provider>
  );
}

export default App;
