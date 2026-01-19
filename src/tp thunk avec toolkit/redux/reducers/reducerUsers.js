import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {
    users: [],
    loading: false,
    error: null
}
const fetchUsers = createAsyncThunk('users/fetchUsers', () => {
    return axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res) => res.data)
})
export const userSlice = createSlice({
    name: "users",
    initialState: initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.pending,state=>{
            state.loading=true;
        })
         builder.addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading=false;
            state.users=action.payload;
        })
         builder.addCase(fetchUsers.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error;
            state.users=[]
        })
    }
})
export {fetchUsers}
export default userSlice.reducer