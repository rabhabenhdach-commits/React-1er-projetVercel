import { applyMiddleware, compose, legacy_createStore } from "redux";
import rootReducer from "./reducers/rootReducer ";
import { thunk } from "redux-thunk";
import { configureStore } from "@reduxjs/toolkit";
import reducerPosts from "./reducers/reducerPosts";
import usersReducer from './reducers/reducerUsers'

// const composeEnhancers =
//     window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

// const store = legacy_createStore(
//     rootReducer,
//     composeEnhancers(applyMiddleware(thunk))
// )
// const store=configureStore({
//     reducer:rootReducer
// })
const store = configureStore({
    reducer: {
        posts: reducerPosts,
        users: usersReducer
    }
})
export default store