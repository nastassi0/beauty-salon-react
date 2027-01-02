import { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Box, Button, TextField, Typography, Paper, Alert, Stack, CircularProgress 
} from '@mui/material';
import { performLogin } from "../redux/Actions/AuthActions"; 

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
    <Box 
      sx={{ 
        display: 'flex', justifyContent: 'center', alignItems: 'center', 
        minHeight: '80vh', p: 3 
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400, borderRadius: 2 }}>
        <Typography variant="h5" component="h1" gutterBottom fontWeight="bold" color="primary">
          Добро пожаловать
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Войдите, чтобы начать работу!
        </Typography>

        <Box component="form" onSubmit={handleLogin}>
          <Stack spacing={2}>
            <TextField 
              label="Электронная почта" type="email" required fullWidth
              value={email} onChange={(e) => setEmail(e.target.value)}
              disabled={loading} autoComplete="username"
            />
            <TextField 
              label="Пароль" type="password" required fullWidth
              value={password} onChange={(e) => setPassword(e.target.value)}
              disabled={loading} autoComplete="current-password"
            />
            
            {error && <Alert severity="error">{error}</Alert>}

            <Button 
              type="submit" variant="contained" size="large" fullWidth
              disabled={loading}
              endIcon={loading && <CircularProgress size={20} color="inherit" />}
            >
              {loading ? 'Вход...' : 'Войти'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
          Впервые здесь?{' '}
          <RouterLink to="/register" style={{ textDecoration: 'none', fontWeight: 'bold', color: 'inherit' }}>
            Создайте аккаунт.
          </RouterLink>
        </Typography>
      </Paper>
    </Box>
  );
}