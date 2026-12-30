import { combineReducers } from '@reduxjs/toolkit';
import staffReducer from "../reducers/staffReducer"; 
import authReducer from "../reducers/authReducer";

const rootReducer = combineReducers({
  staff: staffReducer,
  auth: authReducer
});

export default rootReducer;