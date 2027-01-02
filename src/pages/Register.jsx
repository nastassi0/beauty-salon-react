import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { 
  Box, Button, TextField, Typography, Paper, Alert, Stack, CircularProgress 
} from '@mui/material';
import apiClient from '../redux/api'; // Используем наш Axios клиент

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await apiClient.post('/register', { email, password });
      
      setSuccess('Аккаунт успешно создан! Перенаправление...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error('Ошибка регистрации:', err);
      setError(err.response?.data?.error || 'Не удалось связаться с сервером');
    } finally {
      setLoading(false);
    }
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
          Регистрация
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Создайте аккаунт, чтобы начать работу!
        </Typography>

        <Box component="form" onSubmit={handleRegister}>
          <Stack spacing={2}>
            <TextField 
              label="Электронная почта" type="email" required fullWidth
              value={email} onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            <TextField 
              label="Пароль" type="password" required fullWidth
              value={password} onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}

            <Button 
              type="submit" variant="contained" size="large" fullWidth
              disabled={loading}
              endIcon={loading && <CircularProgress size={20} color="inherit" />}
            >
              {loading ? 'Создание...' : 'Зарегистрироваться'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
          Уже есть аккаунт?{' '}
          <RouterLink to="/login" style={{ textDecoration: 'none', fontWeight: 'bold', color: 'inherit' }}>
            Войти
          </RouterLink>
        </Typography>
      </Paper>
    </Box>
  );
}