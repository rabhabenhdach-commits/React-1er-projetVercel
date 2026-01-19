import { ADD_CLIENT, DELETE_CLIENT, UPDATE_CLIENT } from "./type";

const initialState = {
  clients: [],
};

export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_CLIENT:
      return { ...state, clients: [...state.clients, action.payload] };

    case UPDATE_CLIENT:
      return {
        ...state,
        clients: state.clients.map(client =>
          client.id === action.payload.id ? action.payload : client
        ),
      };

    case DELETE_CLIENT:
      return {
        ...state,
        clients: state.clients.filter(client => client.id !== action.payload),
      };

    default:
      return state;
  }
}
