import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './RattrapagePage.css';

function RattrapagePage() {
  const [rattrapages, setRattrapages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState('ETUDIANT');
  const [showForm, setShowForm] = useState(false);

  const [newRattrapage, setNewRattrapage] = useState({
    date: new Date().toISOString().split('T')[0],
    matiere: '',
    description: '',
    heureDebut: '14:00',
    heureFin: '16:00'
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role || 'ETUDIANT');
      } catch (e) {}
    }
    fetchRattrapages();
  }, []);

  const fetchRattrapages = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3100/api/etudiants/rattrapages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRattrapages(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRattrapage = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3100/api/etudiants/rattrapages', newRattrapage, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("✅ Session de rattrapage créée avec succès !");
      setShowForm(false);
      setNewRattrapage({
        date: new Date().toISOString().split('T')[0],
        matiere: '',
        description: '',
        heureDebut: '14:00',
        heureFin: '16:00'
      });
      fetchRattrapages();
    } catch (err) {
      alert("❌ Erreur lors de la création de la session");
    }
  };

  const canCreate = userRole === 'ADMIN' || userRole === 'ENSEIGNANT';

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>📅 Sessions de Rattrapage</h1>
        {canCreate && (
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            + Nouvelle Session de Rattrapage
          </button>
        )}
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Ajouter une Session de Rattrapage</h3>
          <form onSubmit={handleAddRattrapage}>
            <input 
              type="date" 
              value={newRattrapage.date} 
              onChange={(e) => setNewRattrapage({...newRattrapage, date: e.target.value})} 
              required 
            />
            <input 
              type="text" 
              placeholder="Matière" 
              value={newRattrapage.matiere} 
              onChange={(e) => setNewRattrapage({...newRattrapage, matiere: e.target.value})} 
              required 
            />
            <div style={{display: 'flex', gap: '10px'}}>
              <input 
                type="time" 
                value={newRattrapage.heureDebut} 
                onChange={(e) => setNewRattrapage({...newRattrapage, heureDebut: e.target.value})} 
              />
              <input 
                type="time" 
                value={newRattrapage.heureFin} 
                onChange={(e) => setNewRattrapage({...newRattrapage, heureFin: e.target.value})} 
              />
            </div>
            <textarea 
              placeholder="Description (ex: Rattrapage du cours annulé...)" 
              value={newRattrapage.description} 
              onChange={(e) => setNewRattrapage({...newRattrapage, description: e.target.value})}
              rows="3"
            />
            
            <div className="form-buttons">
              <button type="submit" className="save-btn">Créer la Session</button>
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Chargement des sessions de rattrapage...</p>
      ) : rattrapages.length === 0 ? (
        <div className="empty-state">
          <p>Aucune session de rattrapage pour le moment.</p>
        </div>
      ) : (
        <table className="rattrapage-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Matière</th>
              <th>Horaire</th>
              <th>Description</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {rattrapages.map((r, i) => (
              <tr key={i}>
                <td>{r.date}</td>
                <td><strong>{r.matiere}</strong></td>
                <td>{r.heureDebut} - {r.heureFin}</td>
                <td>{r.description || '-'}</td>
                <td className="status">Programmée</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RattrapagePage;