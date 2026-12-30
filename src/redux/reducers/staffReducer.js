import { 
  SET_STAFF, 
  ADD_STAFF_SUCCESS, 
  DELETE_STAFF_SUCCESS, 
  STAFF_LOADING, 
  STAFF_ERROR 
} from '../constants';

const initialState = {
  list: [],
  loading: false,
  error: null
};

export default function staffReducer(state = initialState, action) {
  switch (action.type) {
    case STAFF_LOADING:
      return { ...state, loading: true, error: null };
    
    case SET_STAFF:
      return { ...state, loading: false, list: action.payload };
    
    case ADD_STAFF_SUCCESS:
      return { ...state, loading: false, list: [...state.list, action.payload] };
    
    case DELETE_STAFF_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        list: state.list.filter(item => item.id !== action.payload) 
      };
    
    case STAFF_ERROR:
      return { ...state, loading: false, error: action.payload };
      
    default:
      return state;
  }
}