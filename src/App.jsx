// src/App.jsx
import { useState, useEffect } from 'react';
import './App.css';

// Backend API adresimiz
const API_URL = 'http://localhost:3000/api/v1';

function App() {
  const [users, setUsers] = useState([]);
  const [shifts, setShifts] = useState([]);

  // Form stateleri
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('');

  const [shiftName, setShiftName] = useState('');
  const [shiftStart, setShiftStart] = useState('');
  const [shiftEnd, setShiftEnd] = useState('');

  const [error, setError] = useState(null);

  // Verileri yükleme fonksiyonu
  const fetchData = async () => {
    try {
      setError(null); // Hataları temizle
      const [usersRes, shiftsRes] = await Promise.all([
        fetch(`${API_URL}/users`),
        fetch(`${API_URL}/shifts`)
      ]);

      if (!usersRes.ok || !shiftsRes.ok) {
        throw new Error("API'ye bağlanılamadı.");
      }

      const usersData = await usersRes.json();
      const shiftsData = await shiftsRes.json();

      setUsers(usersData);
      setShifts(shiftsData);

    } catch (e) {
      console.error(e);
      setError("Veriler yüklenemedi. Backend sunucusunun (rails s) çalıştığından ve CORS ayarının yapıldığından emin olun.");
    }
  };

  // Sayfa yüklendiğinde verileri çek
  useEffect(() => {
    fetchData();
  }, []);

  // --- Kullanıcı (User) İşlemleri ---
  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: { name: userName, email: userEmail, role: userRole }
        })
      });
      if (!res.ok) throw new Error("Kullanıcı oluşturulamadı. (Email benzersiz olmalı)");
      const newUser = await res.json();

      // Formu temizle ve listeyi güncelle
      setUserName(''); setUserEmail(''); setUserRole('');
      setUsers(prevUsers => [...prevUsers, newUser]); // Listeyi yeniden çekmek yerine state'e ekle
    } catch (e) { setError(e.message); }
  };

  // !!!!!!!!!!!!!!! DÜZELTME BURADA !!!!!!!!!!!!!!!
  // Silme işleminden sonra state'i filtrelemek YERİNE,
  // sunucudan güncel listeyi (fetchData) çekiyoruz.
  const handleDeleteUser = async (id) => {
    try {
      const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Kullanıcı silinemedi.");
      // Listeyi yeniden çekmek yerine state'i yerel olarak güncelle
      setUsers(users.filter(user => user.id !== id));
    } catch (e) { setError(e.message || "Silme işlemi başarısız."); }
  };
  // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

  // --- Vardiya (Shift) İşlemleri ---
  const handleCreateShift = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/shifts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shift: { name: shiftName, start_time: shiftStart, end_time: shiftEnd }
        })
      });
      if (!res.ok) throw new Error("Vardiya oluşturulamadı");
      const newShift = await res.json();

      // Formu temizle ve listeyi güncelle
      setShiftName(''); setShiftStart(''); setShiftEnd('');
      setShifts(prevShifts => [...prevShifts, newShift]); // Listeyi yeniden çekmek yerine state'e ekle
    } catch (e) { setError(e.message); }
  };

  // !!!!!!!!!!!!!!! DÜZELTME BURADA !!!!!!!!!!!!!!!
  const handleDeleteShift = async (id) => {
    try {
      const res = await fetch(`${API_URL}/shifts/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Vardiya silinemedi.");
      // Listeyi yeniden çekmek yerine state'i yerel olarak güncelle
      setShifts(shifts.filter(shift => shift.id !== id));
    } catch (e) { setError(e.message || "Silme işlemi başarısız."); }
  };
  // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

  return (
    <div className="App">
      <header className="App-header">
        <h1>Vardiya Yönetim Sistemi</h1>
      </header>

      {/* Hata mesajı göstergesi */}
      {error && <p className="error" data-cy="error-message">{error}</p>}

      <div className="container">
        {/* ======================= */}
        {/* KULLANICI BÖLÜMÜ        */}
        {/* ======================= */}
        <div className="column">
          <div className="form-container">
            <h3>Yeni Kullanıcı Ekle</h3>
            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label>Ad:</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="örn: Mustafa Şahin"
                  required
                  data-cy="user-name-input"
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="örn: test@mail.com (Benzersiz olmalı)"
                  required
                  data-cy="user-email-input"
                />
              </div>
              <div className="form-group">
                <label>Rol:</label>
                <input
                  type="text"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  placeholder="örn: admin"
                  required
                  data-cy="user-role-input"
                />
              </div>
              <button type="submit" className="btn-create" data-cy="create-user-btn">
                Kullanıcı Oluştur
              </button>
            </form>
          </div>

          <div className="list-container">
            <h3>Kullanıcı Listesi</h3>
            <ul data-cy="user-list">
              {users.map(user => (
                <li key={user.id}>
                  <span><strong>{user.name}</strong> ({user.email}) - Rol: {user.role}</span>
                  <div className="actions">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="btn-delete"
                      data-cy={`delete-user-${user.id}`}
                    >
                      Sil
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ======================= */}
        {/* VARDİYA BÖLÜMÜ          */}
        {/* ======================= */}
        <div className="column">
          <div className="form-container">
            <h3>Yeni Vardiya Ekle</h3>
            <form onSubmit={handleCreateShift}>
              <div className="form-group">
                <label>Vardiya Adı:</label>
                <input
                  type="text"
                  value={shiftName}
                  onChange={(e) => setShiftName(e.target.value)}
                  placeholder="örn: Sabah Vardiyası"
                  required
                  data-cy="shift-name-input"
                />
              </div>
              <div className="form-group">
                <label>Başlangıç (Tarih ve Saat):</label>
                <input
                  type="datetime-local"
                  value={shiftStart}
                  onChange={(e) => setShiftStart(e.target.value)}
                  required
                  data-cy="shift-start-input"
                />
              </div>
              <div className="form-group">
                <label>Bitiş (Tarih ve Saat):</label>
                <input
                  type="datetime-local"
                  value={shiftEnd}
                  onChange={(e) => setShiftEnd(e.target.value)}
                  required
                  data-cy="shift-end-input"
                />
              </div>
              <button type="submit" className="btn-create" data-cy="create-shift-btn">
                Vardiya Oluştur
              </button>
            </form>
          </div>

          <div className="list-container">
            <h3>Vardiya Listesi</h3>
            <ul data-cy="shift-list">
              {shifts.map(shift => (
                <li key={shift.id}>
                  {/* Tarih formatını daha okunaklı hale getiriyoruz */}
                  <span><strong>{shift.name}</strong> ({new Date(shift.start_time).toLocaleString('tr-TR')} - {new Date(shift.end_time).toLocaleString('tr-TR')})</span>
                  <div className="actions">
                    <button
                      onClick={() => handleDeleteShift(shift.id)}
                      className="btn-delete"
                      data-cy={`delete-shift-${shift.id}`}
                    >
                      Sil
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;