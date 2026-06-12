import React from 'react';
import './OneWomanShow.css';

import oneshowBanner from '../assets/oneshow.jpg'; 
import oneshowSquare from '../assets/oneshow.jpg'; 

export default function OneWomanShowPage() {
  return (
    <div className="ow-container">
      <main className="ow-content">
        
        {/* --- SECTION 1 (HAUT) --- */}
        <section className="ow-section-top">
          {/* Grand texte principal */}
          <div className="ow-main-text">
            <p>
              Vous voulez rire ? Venez voir mon One Woman Show ! Vous ne serez pas déçu, 
              vous allez rire du début à la fin. Un spectacle unique, plein d'énergie, 
              d'anecdotes croustillantes et de bonne humeur partagée. 
              Réservez vos places dès maintenant pour assurer votre soirée !
            </p>
          </div>

          {/* Grande Image / Bannière */}
          <div className="ow-banner-wrapper">
            <img src={oneshowBanner} alt="Spectacle One Woman Show" className="ow-banner-img" />
          </div>
        </section>

        {/* --- SECTION 2 (BAS) --- */}
        <section className="ow-split-section">
          {/* Petite image */}
          <div className="ow-split-image-box">
            <img src={oneshowSquare} alt="Détails spectacle" className="ow-split-img" />
          </div>

          {/* Texte à côté de la petite image */}
          <div className="ow-split-text-box">
            <p>
              Dates des tournées, actus de dernière minute et surprises à venir... 
              Ne manquez rien des prochaines représentations près de chez vous.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}