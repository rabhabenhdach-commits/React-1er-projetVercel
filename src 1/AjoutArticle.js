import React, { useState } from "react";

function AjoutArticle() {
  const [id, setId] = useState("");
  const [designation, setDesignation] = useState("");
  const [prix, setPrix] = useState("");
  const [articles, setArticles] = useState([]);

  function handleAddArticle() {
    if (id && designation && prix) {
      setArticles((a) => [...a, { id, designation, prix }]);
      setId("");
      setDesignation("");
      setPrix("");
    }
  }

  return (
    <div className="container ">
      <h1 >Ajout d'un Article</h1>

      <label>
        Id :
        <input type="number" value={id} onChange={(e) => setId(e.target.value)} />
      </label>
      <br />

      <label>
        Désignation :
        <input type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} />
      </label>
      <br />

      <label>
        Prix :
        <input type="text" value={prix} onChange={(e) => setPrix(e.target.value)} />
      </label>
      <br />

      <button className="btn btn-success" onClick={handleAddArticle}>
        Ajouter
      </button>

      <h3>Liste des articles</h3>
      <ul>
        {articles.map((a, i) => (
          <li key={i}>
            {a.id} | {a.designation} | {a.prix}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AjoutArticle;
