import { useState } from 'react';
import axios from 'axios';

export default function AddNote({ onNoteAdded }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('Moyenne');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      alert("Vous devez être connecté pour ajouter une note.");
      return;
    }

    try {
      await axios.post('http://127.0.0.1:8000/api/notes', {
        title: title,
        content: content,
        priority: priority
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Note enregistrée !");
      setTitle('');
      setContent('');
      setPriority('Moyenne');
      if (onNoteAdded) onNoteAdded();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout de la note");
    }
  };

  return (
    <div className="add-note-card">
      <h3>📝 Ajouter une nouvelle note</h3>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Titre de la note (max 100)" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <textarea 
          placeholder="Contenu de la note..." 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          required 
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Basse">Basse Priorité</option>
          <option value="Moyenne">Moyenne Priorité</option>
          <option value="Haute">Haute Priorité</option>
        </select>
        <button type="submit">✓ Enregistrer la note</button>
      </form>
    </div>
  );
}