import { useState } from 'react';
import axios from 'axios'; 
import '../styles/Auth.css';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("Inscription de :", name);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/register', {
        name: name,
        email: email,
        password: password
      });
      console.log("Réponse serveur :", response.data);
      localStorage.setItem('token', response.data.token);
      alert("✓ Inscription réussie pour " + name + " !");
      window.location.href = '/notes'; 
    } catch (error) {
      console.error("Erreur détaillée :", error);
      const message = error.response?.data?.message || "Erreur de connexion au serveur";
      alert("❌ Erreur : " + message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container"> 
      <div className="auth-card">    
        <h1>📝 Inscription</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="text"  
            placeholder="Votre nom d'utilisateur" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            required 
          />
          <input  
            type="email" 
            placeholder="Votre email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required  
          />
          <input 
            type="password" 
            placeholder="Votre mot de passe"  
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type="submit" disabled={loading}>
            {loading ? "Inscription en cours..." : "Créer un compte"}
          </button>
        </form>
        <p>Déjà un compte ? <a href="/login">Se connecter</a></p>
      </div>
    </div>
  );
}