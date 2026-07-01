import React, { useState } from 'react';
import AuthService from './services/AuthService';

function LoginComponent({ setIsLoggedIn }) {
  const [nom_utilisateur, setNomUtilisateur] = useState('');  // ← غيرناه
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await AuthService.login(nom_utilisateur, password);
      localStorage.setItem('token', data.token);
      setIsLoggedIn(true);
    } catch (err) {
      setError('اسم المستخدم أو كلمة المرور خاطئة');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: '400px', 
      margin: '100px auto', 
      padding: '20px', 
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>تسجيل الدخول</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="اسم المستخدم (مثال: ahmed)"
          value={nom_utilisateur}
          onChange={(e) => setNomUtilisateur(e.target.value)}
          required
          style={{ 
            display: 'block', 
            margin: '10px auto', 
            padding: '10px', 
            width: '80%' 
          }}
        />
        <input
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ 
            display: 'block', 
            margin: '10px auto', 
            padding: '10px', 
            width: '80%' 
          }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '12px 30px', 
            marginTop: '15px',
            backgroundColor: '#0a7cff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          {loading ? 'جاري الدخول...' : 'دخول'}
        </button>
      </form>
    </div>
  );
}

export default LoginComponent;