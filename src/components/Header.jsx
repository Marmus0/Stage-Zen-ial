import React, { useState } from 'react';
import './Header.css';
import LogoZenial from '../assets/logo.png'; // Corrigé : 'L' majuscule pour correspondre au JSX

export default function Header({ changePage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const goToPage = (pageName) => {
    if (changePage) changePage(pageName);
    setIsMenuOpen(false); 
  };

  return (
    <header className="main-header">
        <div className="header-container">
            {/* À GAUCHE : Logo */}
            <div className="header-logo" onClick={() => goToPage('Accueil')} style={{ cursor: 'pointer' }}>
                <img src={LogoZenial} alt="Zenial Logo" />
            </div>

            {/* AU MILIEU : Bouton mobile (Redirige maintenant vers l'inscription) */}
            <button 
              className="mobile-connect-btn" 
              onClick={() => goToPage('inscription')}
              style={{ cursor: 'pointer' }}
            >
              Se connecter
            </button>

            {/* À DROITE : Navigation ordinateur */}
            <nav className="desktop-nav">
                <a onClick={() => goToPage('livres')} style={{ cursor: 'pointer' }}>Livres</a>
                <a onClick={() => goToPage('show')} style={{ cursor: 'pointer' }}>One woman show</a>
                <a onClick={() => goToPage('zenial')} style={{ cursor: 'pointer' }}>Zen'ial</a>
                <a onClick={() => goToPage('inscription')} className="register-link" style={{ cursor: 'pointer' }}>S'inscrire</a>
                <a onClick={() => goToPage('reservation')} style={{ cursor: 'pointer' }}>Réservation</a>
            </nav>

            {/* À DROITE : Bouton Burger */}
            <button className={`burger-menu ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Menu">
                <span className="burger-bar"></span>
                <span className="burger-bar"></span>
                <span className="burger-bar"></span>
            </button>
        </div>

        {/* MENU DÉROULANT MOBILE */}
        <nav className={`mobile-nav ${isMenuOpen ? 'active' : ''}`}>
            <a onClick={() => goToPage('livres')} style={{ cursor: 'pointer' }}>Livres</a>
            <a onClick={() => goToPage('show')} style={{ cursor: 'pointer' }}>One woman show</a>
            <a onClick={() => goToPage('zenial')} style={{ cursor: 'pointer' }}>Zenial</a>
            <a onClick={() => goToPage('reservation')} style={{ cursor: 'pointer' }}>Réservation</a>
            <a onClick={() => goToPage('inscription')} style={{ cursor: 'pointer', fontWeight: 'bold' }}>S'inscrire</a>
        </nav>
    </header>
  );
}