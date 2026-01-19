import { types } from "./types";

export function ajouterCommande(commande){
    return {
    type : types.ajouterCommande,
    payload : commande
    }
}

export function supprimerCommande(idCommande){
    return {
    type : types.supprimerCommande,
    payload : idCommande
    }
}

export const modifierCommande = (idCommande, qte) => {
  return {
    type: "MODIFIER_COMMANDE",
    payload: { idCommande, qte }
  }
}