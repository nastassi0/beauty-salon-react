// src/App.jsx
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import StaffPage from "./pages/StaffPage.jsx";
import LoginPage from './pages/Login.jsx';
import AccountPage from './pages/AccountPage.jsx'; 
import RegisterPage from './pages/Register.jsx';
import { logout } from "./redux/Actions/AuthActions"; 
import './App.css';

function App() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Router>
      <nav className="navbar">
        <NavLink to="/" className="nav-link-main">Главная</NavLink>
        <NavLink to="/staff" className="nav-link-staff">Работники Салона</NavLink>
        
        {!currentUser ? (
          <NavLink to="/login" className="nav-link-login">Войти</NavLink>
        ) : (
          <>
            <NavLink to="/account" className="nav-link-account">Мой Аккаунт</NavLink>
            <button onClick={handleLogout} className="logout-btn">
              Выйти {currentUser.first_name ? `(${currentUser.first_name})` : ''}
            </button>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="home-container">
            <h1 className="home-title">Добро пожаловать в систему управления салоном красоты</h1>
            <p className="home-text">Нажмите на «Работники Салона» в меню выше, чтобы перейти к таблице.</p>
          </div>
        } />

        <Route path="/staff" element={<StaffPage />} />
        
        <Route path="/login" element={<LoginPage />} />

        <Route path="/account" element={currentUser ? <AccountPage user={currentUser} /> : <Navigate to="/login" />} />
        <Route path="/register" element={<RegisterPage />} /> 
      </Routes>
    </Router>
  );
}

export default App;
