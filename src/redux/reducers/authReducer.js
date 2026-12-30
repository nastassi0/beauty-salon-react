
import { LOGIN_SUCCESS, LOGOUT, AUTH_LOADING, AUTH_ERROR } from '../constants';

const initialState = {
  user: null,
  loading: false,
  error: null
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case AUTH_LOADING:
      return { ...state, loading: true, error: null };

    case LOGIN_SUCCESS:
      return { ...state, loading: false, user: action.payload };

    case LOGOUT:
      return { ...state, loading: false, user: null };

    case AUTH_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}