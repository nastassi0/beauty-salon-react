import { LOGIN_SUCCESS, LOGOUT, AUTH_LOADING, AUTH_ERROR } from '../constants';

export const loginSuccess = (user) => ({ type: LOGIN_SUCCESS, payload: user });
export const logout = () => ({ type: LOGOUT });
export const authLoading = () => ({ type: AUTH_LOADING });
export const authError = (err) => ({ type: AUTH_ERROR, payload: err });

export const performLogin = (email, password) => async (dispatch) => {
  dispatch(authLoading());
  try {
    const loginResponse = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const loginData = await loginResponse.json();
    if (!loginResponse.ok) throw new Error(loginData.error || 'Неверный Email или Password');

    const accountsResponse = await fetch('http://localhost:5000/api/accounts');
    const accountsData = await accountsResponse.json();
    const currentAccount = accountsData.find(acc => acc.email === loginData.email);

    const staffResponse = await fetch('http://localhost:5000/api/staff');
    const staffData = await staffResponse.json();
    const currentStaff = staffData.find(st => st.id === currentAccount?.staff_id);

    const userData = {
      email: loginData.email,
      id: currentAccount?.id || 1,
      staffId: currentAccount?.staff_id || 1,
      first_name: currentStaff ? currentStaff.first_name : "Не указано",
      second_name: currentStaff ? currentStaff.second_name : "Не указано",
      specialization: currentStaff ? currentStaff.specialization : "Пользователь",
      phone_number: currentStaff ? currentStaff.phone_number : "—",
      birth_date: currentStaff ? currentStaff.birth_date : "—"
    };

    dispatch(loginSuccess(userData));
  } catch (error) {
    dispatch(authError(error.message));
  }
};