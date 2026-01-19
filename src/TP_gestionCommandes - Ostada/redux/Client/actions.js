import { types } from "./types";

export function ajouterClient(client){
    return {
        type:types.ajouterClient,
        payload:client
    }
}
export function supprimerClient(idClient){
    return {
        type:types.supprimerClient,
        payload:idClient
    }
}
export function modifierClient(client){
    return {
        type:types.modifierClient,
        payload:client
    }
}