import React from 'react';

function MainApplicationComponent({ setIsLoggedIn }) {
  
  const handleLogout = () => {
    // 1. Fassa5 el token mel navigateur
    localStorage.removeItem('token');
    
    // 2. Rajja3 el user lel page mta3 el Login
    setIsLoggedIn(false); 
    
    console.log("✅ User déconnecté avec succès !");
  };

  return (
    <div style={{
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      backgroundColor: '#f0f4f9',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white', 
        padding: '40px', 
        borderRadius: '15px', 
        textAlign: 'center',
        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#0a7cff' }}>🎉 Bienvenue dans l'application principale !</h1>
        <p style={{ color: '#555', fontSize: '18px', marginBottom: '30px' }}>
          Vous êtes authentifié avec succès.
        </p>
        
        <button 
          onClick={handleLogout} 
          style={{
            padding: '12px 30px', 
            backgroundColor: '#ff4d4f', 
            color: 'white',
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '16px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          Déconnexion
        </button>
      </div>
    </div>
  );
}

export default MainApplicationComponent;
