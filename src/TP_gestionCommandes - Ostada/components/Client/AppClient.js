import React, { useState } from 'react'
import './App.css'
import FormClient from './FormClient'
import ListeClients from './ListeClients'
import { useSelector } from 'react-redux'
function AppClient() {
    const clients = useSelector((state) => state.clients)
    const [client, setClient] = useState({})
    const [typeForm, setTypeForm] = useState('Ajout')
    return (
        <div className='App'>
            <FormClient client={client} typeForm={typeForm} setTypeForm={setTypeForm} />
            {clients.length != 0 && <ListeClients
                setTypeForm={setTypeForm}
                setClient={setClient} />}
        </div>)
}

export default AppClient