import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, Button, TextField, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, CircularProgress, Alert 
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { selectStaffList, selectStaffLoading, selectStaffError } from '../redux/selectors';
import { fetchStaff, addStaff, deleteStaff } from "../redux/Actions/StaffActions";

export default function StaffPage() {
  const dispatch = useDispatch();
  
  const staff = useSelector(selectStaffList);
  const loading = useSelector(selectStaffLoading);
  const error = useSelector(selectStaffError);

  const [formData, setFormData] = useState({
    first_name: '', second_name: '', specialization: '', birth_date: '', phone_number: ''
  });

  useEffect(() => {
    dispatch(fetchStaff());
  }, [dispatch]);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!formData.first_name || !formData.second_name || !formData.specialization) return;
    
    await dispatch(addStaff(formData));
    setFormData({ first_name: '', second_name: '', specialization: '', birth_date: '', phone_number: '' });
  };

  const handleDelete = (id) => {
    dispatch(deleteStaff(id));
  };

  // Глобальный спиннер при первой загрузке
  if (loading && staff.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Отображение ошибки вместо контента
  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      {/* Форма добавления сотрудника */}
      <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom color="primary">Добавить сотрудника</Typography>
        
        <Box component="form" onSubmit={handleAddUser} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <TextField 
            label="Имя" required size="small" 
            value={formData.first_name} 
            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })} 
            sx={{ minWidth: 150 }}
          />
          <TextField 
            label="Фамилия" required size="small" 
            value={formData.second_name} 
            onChange={(e) => setFormData({ ...formData, second_name: e.target.value })} 
            sx={{ minWidth: 150 }}
          />
          <TextField 
            label="Специализация" required size="small" 
            value={formData.specialization} 
            onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} 
            sx={{ minWidth: 180 }}
          />
          <TextField
            label="Дата рождения"
            type="date"
            size="small"
            value={formData.birth_date}
            onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
            onClick={(e) => {
              const input = e.currentTarget.querySelector('input');
              input?.showPicker?.();
            }}
            sx={{
              minWidth: 170,
              '& input': {
                cursor: 'pointer',
              },
            }}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />

          <TextField 
            label="Телефон" placeholder="+375 (29) XXX-XX-XX" size="small"
            value={formData.phone_number} 
            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })} 
            sx={{ minWidth: 160 }}
          />
          
          <Button 
            type="submit" variant="contained" startIcon={<AddIcon />} 
            disabled={loading} sx={{ ml: 'auto' }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : 'Добавить'}
          </Button>
        </Box>
      </Paper>

      <Typography variant="h5" gutterBottom fontWeight="bold">Сотрудники</Typography>
      
      {loading && staff.length > 0 && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
          <CircularProgress size={16} /> <Typography variant="body2">Обновление данных...</Typography>
        </Box>
      )}

      <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Id</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Имя</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Фамилия</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Специализация</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Дата рождения</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Телефон</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Действие</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {staff.map((employee) => (
              <TableRow key={employee.id} hover>
                <TableCell>{employee.id}</TableCell>
                <TableCell>{employee.first_name}</TableCell>
                <TableCell>{employee.second_name}</TableCell>
                <TableCell>
                  <Typography variant="body2" color="primary" fontWeight="medium">
                    {employee.specialization}
                  </Typography>
                </TableCell>
                <TableCell>
                  {employee.birth_date ? new Date(employee.birth_date).toLocaleDateString('ru-RU') : '—'}
                </TableCell>
                <TableCell>{employee.phone_number || '—'}</TableCell>
                <TableCell align="right">
                  <Button 
                    variant="outlined" color="error" size="small" startIcon={<DeleteIcon />}
                    onClick={() => handleDelete(employee.id)} disabled={loading}
                  >
                    Удалить
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}