import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  selectStaffList, 
  selectStaffLoading, 
  selectStaffError 
} from '../redux/selectors';
import { fetchStaff, addStaff, deleteStaff } from "../redux/Actions/StaffActions";
import './StaffPage.css';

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

  if (loading && staff.length === 0) return <div className="spinner">Загрузка...</div>;
  if (error) return <div className="error-message">Ошибка: {error}</div>;

  return (
    <div className="staff-container">
      <form onSubmit={handleAddUser} className="staff-form">
        <div className="staff-form-group">
          <label className="staff-form-label">Имя</label>
          <input 
            type="text" 
            required 
            value={formData.first_name} 
            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })} 
            className="staff-form-input w-140" 
          />
        </div>
        
        <div className="staff-form-group">
          <label className="staff-form-label">Фамилия</label>
          <input 
            type="text" 
            required 
            value={formData.second_name} 
            onChange={(e) => setFormData({ ...formData, second_name: e.target.value })} 
            className="staff-form-input w-140" 
          />
        </div>

        <div className="staff-form-group">
          <label className="staff-form-label">Специализация</label>
          <input 
            type="text" 
            required 
            value={formData.specialization} 
            onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} 
            className="staff-form-input w-180" 
          />
        </div>

        <div className="staff-form-group">
          <label className="staff-form-label">Дата рождения</label>
          <input 
            type="date" 
            value={formData.birth_date} 
            onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })} 
            className="staff-form-input w-140" 
          />
        </div>

        <div className="staff-form-group">
          <label className="staff-form-label">Номер телефона</label>
          <input 
            type="text" 
            placeholder="+375 (29) XXX-XX-XX" 
            value={formData.phone_number} 
            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })} 
            className="staff-form-input w-160" 
          />
        </div>

        <button type="submit" className="staff-add-btn" disabled={loading}>
          {loading ? 'Добавление...' : 'Добавить'}
        </button>
      </form>

      <h2 className="staff-title">Сотрудники</h2>
      
      {loading && <div className="spinner-small">Обновление...</div>}

      <table className="staff-table">
        <thead>
          <tr className="staff-table-thead-tr">
            <th className="staff-th-id">Id</th>
            <th>Имя</th>
            <th>Фамилия</th>
            <th>Специализация</th>
            <th>Дата рождения</th>
            <th>Номер телефона</th>
            <th className="staff-th-action">Действие</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((employee, index) => (
            <tr key={employee.id} className={`staff-table-tbody-tr ${index % 2 === 0 ? 'bg-light' : 'bg-white'}`}>
              <td className="staff-td-id">{employee.id}</td>
              <td>{employee.first_name}</td>
              <td>{employee.second_name}</td>
              <td className="staff-td-specialization">{employee.specialization}</td>
              <td>{employee.birth_date ? new Date(employee.birth_date).toLocaleDateString('ru-RU') : '—'}</td>
              <td className="staff-td-phone">{employee.phone_number || '—'}</td>
              <td>
                <button onClick={() => handleDelete(employee.id)} className="staff-delete-btn" disabled={loading}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}