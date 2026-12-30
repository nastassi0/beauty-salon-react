import { LOGIN_SUCCESS, LOGOUT, AUTH_LOADING, AUTH_ERROR } from "../constants";
import apiClient from "../api";

export const logout = () => ({ type: LOGOUT });

export const performLogin = (email, password) => async (dispatch) => {
  dispatch({ type: AUTH_LOADING });
  try {
    const loginRes = await apiClient.post('/login', { email, password });
    
    const accRes = await apiClient.get('/accounts');
    const account = accRes.data.find(a => a.email === loginRes.data.email);

    const staffRes = await apiClient.get('/staff');
    const staff = staffRes.data.find(s => s.id === account?.staff_id);

    const user = {
      email: loginRes.data.email,
      id: account?.id || 1,
      staffId: account?.staff_id || 1,
      first_name: staff?.first_name || "Не указано",
      second_name: staff?.second_name || "Не указано",
      specialization: staff?.specialization || "Пользователь",
      phone_number: staff?.phone_number || "—",
      birth_date: staff?.birth_date || "—"
    };

    dispatch({ type: LOGIN_SUCCESS, payload: user });
  } catch (err) {
    dispatch({ 
      type: AUTH_ERROR, 
      payload: err.response?.data?.error || err.message 
    });
  }
};