import { FETCH_USERS_FAILURE, FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS } from "./types"


export function fetchPosts(){
    return async (dispatch)=>{
        dispatch({
            type:FETCH_USERS_REQUEST
        })
        try{
            const res=await fetch("http://127.0.0.1:8000/api/users")
            const data=await res.json()
            dispatch({
                type:FETCH_USERS_SUCCESS,
                payload:data
            })
        }
        catch(error){
            dispatch({
                type:FETCH_USERS_FAILURE,
                payload:error.message
            })
        }
    }
}