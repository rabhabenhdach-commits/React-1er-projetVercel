import { combineReducers, legacy_createStore } from "redux";
import { reducerClient } from "./Client/reducerClient";
import { reducerProduit } from "./Produit/reducerProduit";
import reducerCommande from "./Commande/reducerCommande";

const rootRducer=combineReducers({
    clients:reducerClient,
    produits:reducerProduit,
    commandes : reducerCommande
})
export const store=legacy_createStore(rootRducer,window.__REDUX_DEVTOOLS_EXTENSION__ &&  window.__REDUX_DEVTOOLS_EXTENSION__())