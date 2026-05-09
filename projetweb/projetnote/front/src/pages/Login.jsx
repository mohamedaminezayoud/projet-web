import { useState } from 'react';
import axios from 'axios';
import '../styles/Auth.css';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login', {
        email: email,
        password: password
      });
      localStorage.setItem('token', response.data.token);
      alert("✓ Connexion réussie ! Bonjour " + response.data.user.name);
      window.location.href = '/notes'; 
    } catch (error) {
      console.error(error);
      alert("❌ Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container"> 
      <div className="auth-card">   
        <h1>🔐 Connexion</h1>
        <form onSubmit={handleSubmit}>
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
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>
        <p>
          Vous n'avez pas de compte ? <Link to="/register">Inscrivez-vous ici</Link>
        </p>
      </div>
    </div>
  );
}