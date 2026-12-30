import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { performLogin } from "../redux/Actions/AuthActions"; 
import './Login.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const error = useSelector((state) => state.auth.error);
  const loading = useSelector((state) => state.auth.loading);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user) {
      navigate('/account');
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    await dispatch(performLogin(email, password));
  };


  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Добро пожаловать</h1>
        <p className="login-subtitle">Войдите, чтобы начать работу!</p>
        <form onSubmit={handleLogin}>
          <div className="login-input-group">
            <input type="email" placeholder="Электронная почта" required value={email} onChange={(e) => setEmail(e.target.value)} className="login-input" disabled={loading}/>
          </div>
          <div className="login-input-group-large">
            <input type="password" placeholder="Пароль" required value={password} onChange={(e) => setPassword(e.target.value)} className="login-input" disabled={loading}/>
          </div>
          {error && <p className="login-error">{error}</p>}
          <div className="login-btn-container">
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </div>
        </form>
        <div className="login-footer">
          Впервые здесь?{' '}
          <Link to="/register" className="login-link" style={{ textDecoration: 'none' }}>Создайте аккаунт.</Link>
        </div>
      </div>
    </div>
  );
}


// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Link } from 'react-router-dom';
// import './Login.css'; // Подключаем внешний CSS-файл

// const LOGIN_API_URL = 'http://localhost:5000/api/login';
// const STAFF_API_URL = 'http://localhost:5000/api/staff';
// const ACCOUNTS_API_URL = 'http://localhost:5000/api/accounts';

// export default function LoginPage({ onLoginSuccess }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');

//     try {
//       const loginResponse = await fetch(LOGIN_API_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password })
//       });

//       const loginData = await loginResponse.json();

//       if (!loginResponse.ok) {
//         setError(loginData.error || 'Неверный Email или Password');
//         return;
//       }

//       const accountsResponse = await fetch(ACCOUNTS_API_URL);
//       const accountsData = await accountsResponse.json();
      
//       const currentAccount = accountsData.find(acc => acc.email === loginData.email);

//       const staffResponse = await fetch(STAFF_API_URL);
//       const staffData = await staffResponse.json();

//       const currentStaff = staffData.find(st => st.id === currentAccount?.staff_id);

//       onLoginSuccess({
//         email: loginData.email,
//         id: currentAccount?.id || 1,
//         staffId: currentAccount?.staff_id || 1,
//         first_name: currentStaff ? currentStaff.first_name : "Не указано",
//         second_name: currentStaff ? currentStaff.second_name : "Не указано",
//         specialization: currentStaff ? currentStaff.specialization : "Пользователь",
//         phone_number: currentStaff ? currentStaff.phone_number : "—",
//         birth_date: currentStaff ? currentStaff.birth_date : "—"
//       });

//       navigate('/account');

//     } catch (err) {
//       console.error('Ошибка авторизации:', err);
//       setError('Не удалось связаться с бэкенд-сервером');
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
        
//         <h1 className="login-title">Добро пожаловать</h1>
//         <p className="login-subtitle">Войдите, чтобы начать работу!</p>

//         <form onSubmit={handleLogin}>
//           <div className="login-input-group">
//             <input
//               type="email"
//               placeholder="Электронная почта"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="login-input"
//             />
//           </div>

//           <div className="login-input-group-large">
//             <input
//               type="password"
//               placeholder="Пароль"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="login-input"
//             />
//           </div>

//           {error && (
//             <p className="login-error">{error}</p>
//           )}

//           <div className="login-btn-container">
//             <button type="submit" className="login-btn">
//               Войти
//             </button>
//           </div>
//         </form>

//         <div className="login-footer">
//           Впервые здесь?{' '}
//           <Link to="/register" className="login-link" style={{ textDecoration: 'none' }}>
//             Создайте аккаунт.
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// }
