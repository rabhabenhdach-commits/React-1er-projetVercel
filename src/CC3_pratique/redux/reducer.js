import { etatInitial } from "../component/etatInitial";
import { type } from "./type";


export const reducer = (state = etatInitial, action) => {
    switch(action.type){
        case type.SupprimerProjet :
          return{
            ...state,
            projets : state.projets.filter(
              (p)=>p.id != action.payload
            )
          }
        case type.ModifierProjet :
          return {
            ...state,projets : state.projets.map(
              (p)=>{
                return p.id == action.payload.id ? 
                  {
                    ...p, ... action.payload
                  } : p
              }
            )
          }
        default : return state;
    }
}