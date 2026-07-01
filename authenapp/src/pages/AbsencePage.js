import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AbsencePage.css';

function AbsencePage() {
  const [absences, setAbsences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [userRole, setUserRole] = useState('ETUDIANT');

  const [newAbsence, setNewAbsence] = useState({
    etudiantId: '',
    date: new Date().toISOString().split('T')[0],
    justification: '',
    statut: 'Non justifiée'
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role || 'ETUDIANT');
      } catch (e) {}
    }
    fetchAbsences();
  }, []);

  const fetchAbsences = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3100/api/etudiants/absences', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAbsences(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des absences");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAbsence = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3100/api/etudiants/absences', newAbsence, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("✅ Absence enregistrée avec succès");
      setShowForm(false);
      setNewAbsence({ etudiantId: '', date: new Date().toISOString().split('T')[0], justification: '', statut: 'Non justifiée' });
      fetchAbsences();
    } catch (err) {
      alert("❌ Erreur lors de l'ajout");
    }
  };

  const canAddAbsence = userRole === 'ADMIN' || userRole === 'ENSEIGNANT';

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>📌 Gestion des Absences</h1>
        {canAddAbsence && (
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            + Nouvelle Absence
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}

      {showForm && (
        <div className="form-card">
          <h3>Ajouter une Absence</h3>
          <form onSubmit={handleAddAbsence}>
            <input type="number" placeholder="ID Étudiant" value={newAbsence.etudiantId} onChange={(e) => setNewAbsence({...newAbsence, etudiantId: e.target.value})} required />
            <input type="date" value={newAbsence.date} onChange={(e) => setNewAbsence({...newAbsence, date: e.target.value})} required />
            <input type="text" placeholder="Justification (optionnel)" value={newAbsence.justification} onChange={(e) => setNewAbsence({...newAbsence, justification: e.target.value})} />
            
            <div className="form-buttons">
              <button type="submit" className="save-btn">Enregistrer</button>
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Chargement...</p>
      ) : absences.length === 0 ? (
        <p className="empty">Aucune absence enregistrée pour le moment.</p>
      ) : (
        <table className="absences-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Étudiant</th>
              <th>Justification</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {absences.map((abs, i) => (
              <tr key={i}>
                <td>{abs.date}</td>
                <td>{abs.etudiant?.nom} {abs.etudiant?.prenom}</td>
                <td>{abs.justification || '---'}</td>
                <td className={abs.justification ? 'status-justified' : 'status-absent'}>
                  {abs.justification ? 'Justifiée' : 'Non justifiée'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AbsencePage;