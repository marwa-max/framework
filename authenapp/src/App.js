// src/App.js
import React, { useState } from 'react';
import LoginComponent from './LoginComponent';
import DashboardPage from './DashboardPage';
import NotesPage from './pages/NotesPage';
import AbsencePage from './pages/AbsencePage';
import RattrapagePage from './pages/RattrapagePage';   // ← أضفنا هذا
import UsersPage from './pages/UsersPage';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginComponent setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <DashboardPage 
      currentPage={currentPage} 
      setCurrentPage={setCurrentPage} 
      onLogout={handleLogout}
    >
      {currentPage === 'notes' && <NotesPage />}
      {currentPage === 'absences' && <AbsencePage />}
      {currentPage === 'rattrapage' && <RattrapagePage />}   {/* ← أضفنا هذا */}
      {currentPage === 'users' && <UsersPage />}
    </DashboardPage>
  );
}

export default App;