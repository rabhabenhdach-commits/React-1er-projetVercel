import { combineReducers } from "redux";
import userReducer from "./reducerUser";


const rootReducer = combineReducers({
  users: userReducer,
});

export default rootReducer;
