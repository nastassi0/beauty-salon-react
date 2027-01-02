import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeProvider, CssBaseline, IconButton, Box, Typography } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { logout } from "./redux/Actions/AuthActions"; 
import StaffPage from "./pages/StaffPage.jsx";
import LoginPage from './pages/Login.jsx';
import AccountPage from './pages/AccountPage.jsx'; 
import RegisterPage from './pages/Register.jsx';
import { lightTheme, darkTheme } from './theme'; 

function App() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogout = () => dispatch(logout());

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline /> 

      
      <Router>
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            p: 2, 
            gap: 1,
            borderBottom: 1, 
            borderColor: 'divider' 
          }}
        >
          <Box 
            component={NavLink} 
            to="/" 
            sx={{
              textDecoration: 'none',
              color: 'text.primary',
              px: 2,
              py: 1,
              transition: 'background-color 0.2s ease',
              '&:hover': { backgroundColor: 'action.hover' },
              '&.active': { color: 'primary.main' }
            }}
          >
            Главная
          </Box>

          <Box 
            component={NavLink} 
            to="/staff" 
            sx={{
              textDecoration: 'none',
              color: 'text.primary',
              px: 2,
              py: 1,
              transition: 'background-color 0.2s ease',
              '&:hover': { backgroundColor: 'action.hover' },
              '&.active': { color: 'primary.main' }
            }}
          >
            Работники Салона
          </Box>

          {!currentUser ? (
            <Box 
              component={NavLink} 
              to="/login" 
              sx={{
                textDecoration: 'none',
                color: 'text.primary',
                px: 2,
                py: 1,
                transition: 'background-color 0.2s ease',
                '&:hover': { backgroundColor: 'action.hover' },
                '&.active': {  color: 'primary.main' }
              }}
            >
              Войти
            </Box>
          ) : (
            <>
              <Box 
                component={NavLink} 
                to="/account" 
                sx={{
                  textDecoration: 'none',
                  color: 'text.primary',
                  px: 2,
                  py: 1,
                  transition: 'background-color 0.2s ease',
                  '&:hover': { backgroundColor: 'action.hover' },
                  '&.active': { fontWeight: 700, color: 'primary.main' }
                }}
              >
                Мой Аккаунт
              </Box>

              <Box 
                component="a" 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
                sx={{
                  textDecoration: 'none',
                  color: 'text.primary',
                  px: 2,
                  py: 1,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  '&:hover': { backgroundColor: 'action.hover' }
                }}
              >
                Выйти {currentUser.first_name ? `(${currentUser.first_name})` : ''}
              </Box>
            </>
          )}

          <Box sx={{ flexGrow: 1 }} />
          <IconButton onClick={() => setIsDarkMode(!isDarkMode)} color="inherit">
            {isDarkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>

        <Routes>
          <Route 
            path="/" 
            element={
              <Box sx={{ p: 5, textAlign: 'center' }}>
                <Typography variant="h2" component="h1" color="primary" fontWeight="bold" gutterBottom>
                  Добро пожаловать в салон красоты
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Нажмите на «Работники Салона» в меню выше, чтобы перейти к таблице.
                </Typography>
              </Box>
            } 
          />
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={currentUser ? <AccountPage user={currentUser} /> : <Navigate to="/login" />} />
          <Route path="/register" element={<RegisterPage />} /> 
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;