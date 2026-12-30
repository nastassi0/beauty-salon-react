import { 
  SET_STAFF, ADD_STAFF_SUCCESS, DELETE_STAFF_SUCCESS, 
  STAFF_LOADING, STAFF_ERROR 
} from '../constants';

const API_URL = 'http://localhost:5000/api/staff';

export const setStaff = (data) => ({ type: SET_STAFF, payload: data });
export const addStaffSuccess = (data) => ({ type: ADD_STAFF_SUCCESS, payload: data });
export const deleteStaffSuccess = (id) => ({ type: DELETE_STAFF_SUCCESS, payload: id });
export const staffLoading = () => ({ type: STAFF_LOADING });
export const staffError = (err) => ({ type: STAFF_ERROR, payload: err });


export const fetchStaff = () => async (dispatch) => {
  dispatch(staffLoading());
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Ошибка сети');
    const data = await response.json();
    dispatch(setStaff(data));
  } catch (error) {
    dispatch(staffError(error.message));
  }
};

export const addStaff = (formData) => async (dispatch) => {
  dispatch(staffLoading());
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (!response.ok) throw new Error('Ошибка при добавлении');
    const data = await response.json();
    dispatch(addStaffSuccess(data));
  } catch (error) {
    dispatch(staffError(error.message));
  }
};

export const deleteStaff = (id) => async (dispatch) => {
  dispatch(staffLoading());
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Ошибка при удалении');
    dispatch(deleteStaffSuccess(id));
  } catch (error) {
    dispatch(staffError(error.message));
  }
};