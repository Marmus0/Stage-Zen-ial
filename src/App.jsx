import React, { useState } from 'react';
import Header from './components/Header';
import Carousel from './components/Carousel';
import Livres from './components/Livres'; 
import OneWomanShow from './components/OneWomanShow'; 
import ZenialPage from './components/ZenialPage';     
import Inscription from './components/Inscription'; 
import Reservation from './components/Reservation'; 
// 1. On importe la nouvelle page des mentions légales
import MentionLegal from './components/MentionLegal'; 
import Footer from './components/Footer';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('accueil');

  const renderMainContent = () => {
    switch (currentPage) {
      case 'livres':
        return <Livres />;
      case 'show':
        return <OneWomanShow />;
      case 'zenial':
        return <ZenialPage />;
      case 'inscription': 
        return <Inscription />;
      case 'reservation': 
        return <Reservation />;
      // 2. On ajoute le cas pour afficher les Mentions Légales
      case 'mentions': 
        return <MentionLegal />;
      case 'accueil':
      default:
        return <Carousel />;
    }
  };

  return (
    <div className="app-layout">
      
      <Header changePage={setCurrentPage} />

      <main className="app-content">
        {renderMainContent()}
      </main>

      {/* 3. On passe le changePage au Footer pour lier le clic du bas */}
      <Footer changePage={setCurrentPage} />
    </div>
  );
}

export default App;