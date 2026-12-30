import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStaff, addStaff, deleteStaff } from "../redux/Actions/StaffActions";
import './StaffPage.css';

export default function StaffPage() {
  const { list: staff, loading, error } = useSelector((state) => state.staff);
  const dispatch = useDispatch();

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
        <button type="submit" className="staff-add-btn" disabled={loading}>
          {loading ? 'Добавление...' : 'Добавить'}
        </button>
        <div className="staff-form-group">
          <label className="staff-form-label">Имя</label>
          <input type="text" required value={formData.first_name} onChange={(e) => setFormData({ ...formData, first_name: e.target.value })} className="staff-form-input w-140" />
        </div>
        <div className="staff-form-group">
          <label className="staff-form-label">Фамилия</label>
          <input type="text" required value={formData.second_name} onChange={(e) => setFormData({ ...formData, second_name: e.target.value })} className="staff-form-input w-140" />
        </div>
        <div className="staff-form-group">
          <label className="staff-form-label">Специализация</label>
          <input type="text" required value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} className="staff-form-input w-180" />
        </div>
        <div className="staff-form-group">
          <label className="staff-form-label">Дата рождения</label>
          <input type="date" value={formData.birth_date} onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })} className="staff-form-input w-140" />
        </div>
        <div className="staff-form-group">
          <label className="staff-form-label">Номер телефона</label>
          <input type="text" placeholder="+375 (29) XXX-XX-XX" value={formData.phone_number} onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })} className="staff-form-input w-160" />
        </div>
      </form>

      <h2 className="staff-title">Сотрудники</h2>
      
      {/* Спиннер при обновлении списка */}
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



// import { useState, useEffect } from 'react';
// import './StaffPage.css'; // Импортируем внешние стили

// const API_URL = 'http://localhost:5000/api/staff';

// export default function StaffPage() {
//   const [staff, setStaff] = useState([]);
//   const [formData, setFormData] = useState({
//     first_name: '',
//     second_name: '',
//     specialization: '',
//     birth_date: '',
//     phone_number: ''
//   });

//   // 1. READ ALL: Загрузка списка сотрудников при монтировании страницы
//   useEffect(() => {
//     fetchStaff();
//   }, []);

//   const fetchStaff = async () => {
//     try {
//       const response = await fetch(API_URL);
//       const data = await response.json();
//       setStaff(data);
//     } catch (error) {
//       console.error('Ошибка при получении списка сотрудников:', error);
//     }
//   };

//   // 2. CREATE: Добавление нового сотрудника через форму со всеми реальными полями
//   const handleAddUser = async (e) => {
//     e.preventDefault();
//     if (!formData.first_name || !formData.second_name || !formData.specialization) return;

//     try {
//       const response = await fetch(API_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData)
//       });

//       if (response.ok) {
//         fetchStaff();
//         setFormData({ 
//           first_name: '', 
//           second_name: '', 
//           specialization: '', 
//           birth_date: '', 
//           phone_number: '' 
//         }); 
//       }
//     } catch (error) {
//       console.error('Ошибка при добавлении:', error);
//     }
//   };

//   // 3. DELETE: Удаление сотрудника
//   const handleDelete = async (id) => {
//     try {
//       const numericId = Number(id);
//       const response = await fetch(`${API_URL}/${numericId}`, {
//         method: 'DELETE'
//       });

//       if (response.ok) {
//         fetchStaff();
//       }
//     } catch (error) {
//       console.error('Ошибка при удалении:', error);
//     }
//   };

//   return (
//     <div className="staff-container">
      
//       {/* Форма добавления */}
//       <form onSubmit={handleAddUser} className="staff-form">
//         <button type="submit" className="staff-add-btn">
//           Добавить
//         </button>
        
//         <div className="staff-form-group">
//           <label className="staff-form-label">Имя</label>
//           <input 
//             type="text" 
//             required
//             value={formData.first_name}
//             onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
//             className="staff-form-input w-140" 
//           />
//         </div>

//         <div className="staff-form-group">
//           <label className="staff-form-label">Фамилия</label>
//           <input 
//             type="text" 
//             required
//             value={formData.second_name}
//             onChange={(e) => setFormData({ ...formData, second_name: e.target.value })}
//             className="staff-form-input w-140" 
//           />
//         </div>

//         <div className="staff-form-group">
//           <label className="staff-form-label">Специализация</label>
//           <input 
//             type="text" 
//             required
//             value={formData.specialization}
//             onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
//             className="staff-form-input w-180" 
//           />
//         </div>

//         <div className="staff-form-group">
//           <label className="staff-form-label">Дата рождения</label>
//           <input 
//             type="date" 
//             value={formData.birth_date}
//             onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
//             className="staff-form-input w-140" 
//           />
//         </div>

//         <div className="staff-form-group">
//           <label className="staff-form-label">Номер телефона</label>
//           <input 
//             type="text" 
//             placeholder="+375 (29) XXX-XX-XX"
//             value={formData.phone_number}
//             onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
//             className="staff-form-input w-160" 
//           />
//         </div>
//       </form>

//       {/* Заголовок таблицы */}
//       <h2 className="staff-title">Сотрудники</h2>

//       {/* Таблица */}
//       <table className="staff-table">
//         <thead>
//           <tr className="staff-table-thead-tr">
//             <th className="staff-th-id">Id</th>
//             <th>Имя</th>
//             <th>Фамилия</th>
//             <th>Специализация</th>
//             <th>Дата рождения</th>
//             <th>Номер телефона</th>
//             <th className="staff-th-action">Действие</th>
//           </tr>
//         </thead>
//         <tbody>
//           {staff.map((employee, index) => (
//             <tr 
//               key={employee.id} 
//               className={`staff-table-tbody-tr ${index % 2 === 0 ? 'bg-light' : 'bg-white'}`}
//             >
//               <td className="staff-td-id">{employee.id}</td>
//               <td>{employee.first_name}</td>
//               <td>{employee.second_name}</td>
//               <td className="staff-td-specialization">{employee.specialization}</td>
//               <td>
//                 {employee.birth_date ? new Date(employee.birth_date).toLocaleDateString('ru-RU') : '—'}
//               </td>
//               <td className="staff-td-phone">{employee.phone_number || '—'}</td>
//               <td>
//                 <button 
//                   onClick={() => handleDelete(employee.id)}
//                   className="staff-delete-btn"
//                 >
//                   Удалить
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//     </div>
//   );
// }
