import {types} from './types'
export function reducerClient(state = [], action) {
    switch (action.type) {
        case types.ajouterClient:
            return [...state,action.payload]
        case types.modifierClient:
            // console.log('reducer : ',action.payload);
            
            const newState=state.map((c)=>c.id==action.payload.id?
                {...c,...action.payload}:c
        )
            return newState
        case types.supprimerClient:
            return state.filter((c)=>c.id!=action.payload)
        default:
            return state
    }
}