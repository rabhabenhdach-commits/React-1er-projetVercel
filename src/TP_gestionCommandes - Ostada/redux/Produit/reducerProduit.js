import {types} from './types'
export function reducerProduit(state = [], action) {
    switch (action.type) {
        case types.ajouterProduit:
            return [...state,action.payload]
        case types.modifierProduit:
            // console.log('reducer : ',action.payload);
            
            const newState=state.map((c)=>c.id==action.payload.id?
                {...c,...action.payload}:c
        )
            return newState
        case types.supprimerProduit:
            return state.filter((c)=>c.id!=action.payload)
        default:
            return state
    }
}