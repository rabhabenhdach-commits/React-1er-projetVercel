import { types } from "./types";

export function ajouterProduit(produit){
    return {
        type:types.ajouterProduit,
        payload:produit
    }
}
export function supprimerProduit(idProduit){
    return {
        type:types.supprimerProduit,
        payload:idProduit
    }
}
export function modifierProduit(produit){
    return {
        type:types.modifierProduit,
        payload:produit
    }
}