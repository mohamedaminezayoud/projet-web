import { useState, useEffect } from 'react';
import axios from 'axios';
import AddNote from '../components/AddNote';
import '../styles/Notes.css';

export default function NotePages() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null); 
  const [editForm, setEditForm] = useState({ title: '', content: '', priority: '' });

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    const token = localStorage.getItem('token');
    const response = await axios.get('http://127.0.0.1:8000/api/notes', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setNotes(response.data);
  };

  const deleteNote = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette note ?")) {
      const token = localStorage.getItem('token'); 
      try {
        await axios.delete(`http://127.0.0.1:8000/api/notes/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotes(notes.filter(note => note.id !== id));
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Erreur lors de la suppression");
      }
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditForm({ title: note.title, content: note.content, priority: note.priority });
  };

  const saveEdit = async (id) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://127.0.0.1:8000/api/notes/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditingId(null);
      fetchNotes();
    } catch (e) { 
      alert("Erreur lors de la modification"); 
    }
  };

  return (
    <div className="page-wrapper">
      <nav className="navbar">
        <span className="brand">📔 Mes Notes</span>
        <button className="logout-link" onClick={() => { 
          localStorage.removeItem('token'); 
          window.location.href='/login'; 
        }}>
          Quitter
        </button>
      </nav>

      <div className="container">
        <div className="create-card">
          <AddNote onNoteAdded={fetchNotes} />
        </div>

        <div className="notes-stack">
          {notes.length === 0 ? (
            <div className="note-item" style={{ gridColumn: '1 / -1', textAlign: 'center', minHeight: 'auto' }}>
              <p style={{ color: '#999', fontSize: '16px' }}>Aucune note pour le moment. Créez-en une ! 🚀</p>
            </div>
          ) : (
            notes.map((note) => (
              <div key={note.id} className="note-item">
                {editingId === note.id ? (
                  <div className="edit-mode">
                    <input 
                      value={editForm.title} 
                      onChange={e => setEditForm({...editForm, title: e.target.value})}
                      placeholder="Titre de la note"
                    />
                    <textarea 
                      value={editForm.content} 
                      onChange={e => setEditForm({...editForm, content: e.target.value})}
                      placeholder="Contenu de la note"
                    />
                    <select value={editForm.priority} onChange={e => setEditForm({...editForm, priority: e.target.value})}>
                      <option value="Basse">Basse Priorité</option>
                      <option value="Moyenne">Moyenne Priorité</option>
                      <option value="Haute">Haute Priorité</option>
                    </select>
                    <div className="edit-buttons">
                      <button onClick={() => saveEdit(note.id)} className="btn-save">✓ Enregistrer</button>
                      <button onClick={() => setEditingId(null)} className="btn-cancel">✕ Annuler</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '10px'}}>
                      <span className={`priority-tag ${note.priority.toLowerCase()}`}>
                        {note.priority === 'Haute' && '🔴'} {note.priority === 'Moyenne' && '🟡'} {note.priority === 'Basse' && '🟢'} {note.priority}
                      </span>
                      <div>
                        <button onClick={() => startEdit(note)} className="btn-edit" title="Éditer">✏️</button>
                        <button onClick={() => deleteNote(note.id)} className="btn-delete" title="Supprimer">🗑️</button>
                      </div>
                    </div>
                    <h2>{note.title}</h2>
                    <p>{note.content}</p>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}