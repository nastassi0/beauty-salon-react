import { 
  SET_STAFF, ADD_STAFF_SUCCESS, DELETE_STAFF_SUCCESS, 
  STAFF_LOADING, STAFF_ERROR 
} from "../constants";
import apiClient from "../api";

export const fetchStaff = () => async (dispatch) => {
  dispatch({ type: STAFF_LOADING });
  try {
    const response = await apiClient.get('/staff');
    dispatch({ type: SET_STAFF, payload: response.data });
  } catch (err) {
    dispatch({ 
      type: STAFF_ERROR, 
      payload: err.response?.data?.message || err.message 
    });
  }
};

export const addStaff = (formData) => async (dispatch) => {
  dispatch({ type: STAFF_LOADING });
  try {
    const response = await apiClient.post('/staff', formData);
    dispatch({ type: ADD_STAFF_SUCCESS, payload: response.data });
  } catch (err) {
    dispatch({ 
      type: STAFF_ERROR, 
      payload: err.response?.data?.message || err.message 
    });
  }
};

export const deleteStaff = (id) => async (dispatch) => {
  dispatch({ type: STAFF_LOADING });
  try {
    await apiClient.delete(`/staff/${id}`);
    dispatch({ type: DELETE_STAFF_SUCCESS, payload: id });
  } catch (err) {
    dispatch({ 
      type: STAFF_ERROR, 
      payload: err.response?.data?.message || err.message 
    });
  }
};