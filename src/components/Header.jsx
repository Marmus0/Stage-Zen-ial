import React, { useState } from 'react';
import './Header.css';
import logoZenial from '../assets/logo.png'; // Vérifie bien le nom de ton fichier logo

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="header-container">
        {/* À GAUCHE : Le Logo agrandi */}
        <div className="header-logo">
          <img src={logoZenial} alt="Zeni'al Logo" />
        </div>

        {/* AU MILIEU : Bouton visible UNIQUEMENT sur mobile */}
        <button className="mobile-connect-btn">Se connecter</button>

        {/* À DROITE : La navigation ordinateur espacée */}
        <nav className="desktop-nav">
          <a href="#page1">livres</a>
          <a href="#page2">one woman show</a>
          <a href="#page3">zen'ial</a>
          <a href="#register" className="register-link">s'inscrire</a>
        </nav>

        {/* À DROITE : Le bouton Burger (Mobile) */}
        <button className={`burger-menu ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Menu">
          <span className="burger-bar"></span>
          <span className="burger-bar"></span>
          <span className="burger-bar"></span>
        </button>
      </div>

      {/* MENU DÉROULANT MOBILE */}
      <nav className={`mobile-nav ${isMenuOpen ? 'active' : ''}`}>
        <a href="#page1" onClick={toggleMenu}>page 1</a>
        <a href="#page2" onClick={toggleMenu}>page 2</a>
        <a href="#page3" onClick={toggleMenu}>page 3</a>
      </nav>
    </header>
  );
}