import React, { useState } from "react";
import ClientForm from "./ClientForm";
import Client from "./Client";


function App() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);

  function handleAdd(client) {
    setClients([...clients, { ...client, id: Date.now() }]);
  }

  function handleEdit(updatedClient) {
    setClients(
      clients.map((c) => (c.id === updatedClient.id ? updatedClient : c))
    );
    setSelectedClient(null);
  }

  function handleDelete(id) {
    setClients(clients.filter((c) => c.id !== id));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Gestion des Clients</h1>

      <ClientForm
        onAdd={handleAdd}
        onEdit={handleEdit}
        clientToEdit={selectedClient}
      />

      <Client
        clients={clients}
        onEditRequest={setSelectedClient}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
