import React from 'react'

function Compteur(props) {
    const n = 1;
    double_val=(n)=>{
        return n*2;
    }
    n_compteur=(n)=>{
         return n+1;
    }
  return (
    <div>
       <h1> {n}</h1><span>{ n%2 == 0 ? "Pair" : "Impair" }</span>
       <button onClick={double_val}>X2</button>
       <button>+1</button>
    </div>
  )
}

export default Compteur