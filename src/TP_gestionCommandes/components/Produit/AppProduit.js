import React, { useState } from 'react'
import './App.css'
import { useSelector } from 'react-redux'
import FormProduit from './FormProduit'
import ListeProduits from './ListeProduits'
function AppProduit() {
    const produits = useSelector((state) => state.produits)
    const [produit, setProduit] = useState({})
    const [typeForm, setTypeForm] = useState('Ajout')
    return (
        <div className='App'>
            <FormProduit produit={produit} typeForm={typeForm} setTypeForm={setTypeForm} />
            {produits.length != 0 && <ListeProduits
                setTypeForm={setTypeForm}
                setProduit={setProduit} />}
        </div>)
}

export default AppProduit