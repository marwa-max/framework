import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './NotesPage.css';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [userRole, setUserRole] = useState('ETUDIANT');

  const [newNote, setNewNote] = useState({
    etudiantId: '',
    matiereId: '',
    valeur: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role || 'ETUDIANT');
      } catch (e) {}
    }
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3100/api/etudiants/notes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotes(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des notes");
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3100/api/etudiants/notes', newNote, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("✅ Note ajoutée avec succès !");
      setShowForm(false);
      setNewNote({ etudiantId: '', matiereId: '', valeur: '', date: new Date().toISOString().split('T')[0] });
      fetchNotes();
    } catch (err) {
      alert("❌ Erreur lors de l'ajout de la note");
    }
  };

  const canAddNote = userRole === 'ADMIN' || userRole === 'ENSEIGNANT';

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>📝 Mes Notes</h1>
        {canAddNote && (
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            + Ajouter une Note
          </button>
        )}
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-card">
          <h3>Ajouter une Nouvelle Note</h3>
          <form onSubmit={handleAddNote}>
            <input 
              type="number" 
              placeholder="ID Étudiant" 
              value={newNote.etudiantId} 
              onChange={(e) => setNewNote({...newNote, etudiantId: e.target.value})} 
              required 
            />
            <input 
              type="number" 
              placeholder="ID Matière" 
              value={newNote.matiereId} 
              onChange={(e) => setNewNote({...newNote, matiereId: e.target.value})} 
              required 
            />
            <input 
              type="number" 
              step="0.25" 
              placeholder="Note / 20" 
              value={newNote.valeur} 
              onChange={(e) => setNewNote({...newNote, valeur: e.target.value})} 
              required 
            />
            <input 
              type="date" 
              value={newNote.date} 
              onChange={(e) => setNewNote({...newNote, date: e.target.value})} 
            />
            
            <div className="form-buttons">
              <button type="submit" className="save-btn">Enregistrer</button>
              <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Chargement des notes...</p>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <p>Aucune note trouvée pour le moment.</p>
        </div>
      ) : (
        <table className="notes-table">
          <thead>
            <tr>
              <th>Matière</th>
              <th>Note / 20</th>
              <th>Étudiant</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note, i) => (
              <tr key={i}>
                <td><strong>{note.matiere?.nom || note.matiere || '---'}</strong></td>
                <td className="note-value">{note.valeur}</td>
                <td>{note.etudiant?.nom} {note.etudiant?.prenom}</td>
                <td>{note.date || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default NotesPage;