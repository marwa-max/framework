import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UsersPage.css';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [userRole, setUserRole] = useState('ETUDIANT');

  const [newUser, setNewUser] = useState({
    nom_utilisateur: '',
    motDePasse: '',
    role: 'ETUDIANT',
    nom: '',
    prenom: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role || 'ETUDIANT');
      } catch (e) {}
    }
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3100/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3100/api/users', newUser, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("✅ Utilisateur ajouté avec succès !");
      setShowForm(false);
      setNewUser({ 
        nom_utilisateur: '', 
        motDePasse: '', 
        role: 'ETUDIANT', 
        nom: '', 
        prenom: '' 
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Erreur lors de l'ajout";
      alert("❌ " + msg);
    }
  };

  // التحقق من الصلاحيات
  if (userRole !== 'ADMIN') {
    return (
      <div className="main-content">
        <h1>Accès Refusé</h1>
        <p>Vous n'avez pas les droits pour accéder à cette page.</p>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>👥 Gestion des Utilisateurs</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Nouvel Utilisateur
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-card">
          <h3>Ajouter un Nouvel Utilisateur</h3>
          <form onSubmit={handleAddUser}>
            <input 
              type="text" 
              placeholder="Nom d'utilisateur" 
              value={newUser.nom_utilisateur} 
              onChange={(e) => setNewUser({...newUser, nom_utilisateur: e.target.value})} 
              required 
            />
            <input 
              type="password" 
              placeholder="Mot de passe" 
              value={newUser.motDePasse} 
              onChange={(e) => setNewUser({...newUser, motDePasse: e.target.value})} 
              required 
            />
            <select 
              value={newUser.role} 
              onChange={(e) => setNewUser({...newUser, role: e.target.value})}
            >
              <option value="ETUDIANT">Étudiant</option>
              <option value="ENSEIGNANT">Enseignant</option>
              <option value="ADMIN">Administrateur</option>
            </select>
            <input 
              type="text" 
              placeholder="Nom" 
              value={newUser.nom} 
              onChange={(e) => setNewUser({...newUser, nom: e.target.value})} 
            />
            <input 
              type="text" 
              placeholder="Prénom" 
              value={newUser.prenom} 
              onChange={(e) => setNewUser({...newUser, prenom: e.target.value})} 
            />
            
            <div className="form-buttons">
              <button type="submit" className="save-btn">Ajouter</button>
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Chargement des utilisateurs...</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom d'utilisateur</th>
              <th>Nom Complet</th>
              <th>Rôle</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i}>
                <td><strong>{u.nom_utilisateur}</strong></td>
                <td>{u.nom} {u.prenom}</td>
                <td>
                  <span className={`role-badge ${u.role.toLowerCase()}`}>
                    {u.role}
                  </span>
                </td>
                <td>Modifier | Supprimer</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UsersPage;