import React, { useEffect, useState } from "react";

function ClientForm({ onAdd, onEdit, clientToEdit }) {
  const [form, setForm] = useState({
    id:"",
    nom: "",
    prenom:"",
    ville: "",
    telephone: "",
  });

  useEffect(() => {
    if (clientToEdit) setForm(clientToEdit);
  }, [clientToEdit]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (clientToEdit) {
      onEdit(form);
    } else {
      onAdd(form);
    }

    setForm({ nom: "", ville: "", telephone: "" });
  }

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>{clientToEdit ? "Modifier Client" : "Ajouter Client"}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          id:
          <input
            type="text"
            name="id"
            value={form.id}
            onChange={handleChange}
            required
          />
        </label>
        <br /><br />

        <label>
          Nom:
          <input
            type="text"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            required
          />
        </label>
        <br /><br />

        <label>
          Prenom :
          <input
            type="text"
            name="prenom"
            value={form.prenom}
            onChange={handleChange}
            required
          />
        </label>
        <br /><br />

        <label>
          Téléphone:
          <input
            type="tel"
            name="telephone"
            value={form.telephone}
            onChange={handleChange}
            required
          />
        </label>
        <br /><br />

        <button type="submit">
          {clientToEdit ? "Mettre à jour" : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default ClientForm;
