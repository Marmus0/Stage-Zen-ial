import React from 'react';
import './Footer.css'; 

// 1. On récupère changePage ici entre les accolades
export default function Footer({ changePage }) {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-left">
          {/* 2. On remplace le href par le onClick */}
          <a 
            onClick={() => changePage && changePage('mentions')} 
            style={{ cursor: 'pointer' }}
          >
            Mentions légales
          </a>
        </div>
        <div className="footer-right">
          <a href="https://www.facebook.com/p/Zenial-voyante-maitre-reiki-enseignante-magn%C3%A9tiseuse-gu%C3%A9risseuse-100057588635119/" target="_blank" rel="noreferrer" aria-label="Facebook">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/facebook.svg" alt="Facebook" style={{ width: '24px', height: '24px', filter: 'invert(1)' }} />
          </a>
          <a href="https://www.tiktok.com/discover/sylvie-zenial" target="_blank" rel="noreferrer" aria-label="TikTok">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tiktok.svg" alt="TikTok" style={{ width: '24px', height: '24px', filter: 'invert(1)' }} />
          </a>
          <a href="https://www.instagram.com/sylviezenial/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/instagram.svg" alt="Instagram" style={{ width: '24px', height: '24px', filter: 'invert(1)' }} />
          </a>
        </div>
      </div>
    </footer>
  );
}