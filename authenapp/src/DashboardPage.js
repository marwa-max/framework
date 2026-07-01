import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DashboardPage.css';

function DashboardPage({ currentPage, setCurrentPage, onLogout, children }) {
  const [user, setUser] = useState({ name: "Utilisateur", role: "ETUDIANT" });
  const [stats, setStats] = useState({
    totalEtudiants: 0,
    totalNotes: 0,
    totalAbsences: 0
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({
          name: payload.nom || payload.prenom ? `${payload.nom} ${payload.prenom}` : payload.nom_utilisateur || "Utilisateur",
          role: payload.role || "ETUDIANT"
        });
      } catch (e) {}
    }
    if (currentPage === 'dashboard') fetchStats();
  }, [currentPage]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3100/api/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const isAdmin = user.role === 'ADMIN';
  const isTeacher = user.role === 'ENSEIGNANT';

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          🎓 <span>ISET Kébili</span>
        </div>

        <div className="profile">
          <img src="https://i.pravatar.cc/80" alt="profile" className="profile-img" />
          <h3>{user.name}</h3>
          <p className="role-badge">{user.role}</p>
        </div>

        <ul className="menu">
          <li 
            className={currentPage === 'dashboard' ? 'active' : ''} 
            onClick={() => setCurrentPage('dashboard')}
          >
            🏠 Tableau de bord
          </li>
          <li 
            className={currentPage === 'notes' ? 'active' : ''} 
            onClick={() => setCurrentPage('notes')}
          >
            📝 Notes
          </li>
          <li 
            className={currentPage === 'absences' ? 'active' : ''} 
            onClick={() => setCurrentPage('absences')}
          >
            📌 Absences
          </li>
          <li 
            className={currentPage === 'rattrapage' ? 'active' : ''} 
            onClick={() => setCurrentPage('rattrapage')}
          >
            📅 Rattrapage
          </li>

          {isTeacher && <li>📚 Créer un Examen</li>}
          {isTeacher && <li>👥 Mes Classes</li>}

          {isAdmin && (
  <li 
    className={currentPage === 'users' ? 'active' : ''} 
    onClick={() => setCurrentPage('users')}
  >
    👥 Gestion des Utilisateurs
  </li>
)}
          {isAdmin && <li>📚 Gestion des Matières</li>}
          {isAdmin && <li>📊 Statistiques Globales</li>}

          <li>⚙️ Paramètres</li>
        </ul>

        <button className="logout-btn" onClick={onLogout}>
          Déconnexion
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {currentPage === 'dashboard' && (
          <>
            <div className="welcome-section">
              <h1>Bienvenue, {user.name} 👋</h1>
              <p>Voici un aperçu de votre espace de gestion.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>Étudiants</h3>
                <h2>{stats.totalEtudiants}</h2>
                <p>Total</p>
              </div>
              <div className="stat-card">
                <h3>Notes</h3>
                <h2>{stats.totalNotes}</h2>
                <p>Total</p>
              </div>
              <div className="stat-card">
                <h3>Absences</h3>
                <h2>{stats.totalAbsences}</h2>
                <p>Enregistrées</p>
              </div>
            </div>
          </>
        )}

        {children}
      </div>
    </div>
  );
}

export default DashboardPage;