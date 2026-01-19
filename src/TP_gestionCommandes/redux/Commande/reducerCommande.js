import { types } from "./types"

export default function reducerCommande(state = [],action){
    switch (action.type) {
            case types.ajouterCommande:
                return [...state,action.payload]

            case "MODIFIER_COMMANDE":
                const newState=state.map((c)=>c.idCommande==action.payload.idCommande?
                    {...c,...action.payload}:c
            )
                return newState
            case types.supprimerCommande:
                return state.filter((c)=>c.idCommande!=action.payload)
            default:
                return state
        }
}