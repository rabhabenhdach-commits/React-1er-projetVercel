import { type } from "./type"

export function SupprimerProjet(idProjet){
  return {
    type: type.SupprimerProjet,
    payload: idProjet
    
}}
export function sModifierProjeta(projet){
  return {
    type: type.ModifierProjet,
    payload: projet
    
}}


