import React from 'react';
import './OneWomanShow.css';

// Import de tes images pour le One Woman Show
import oneshowBanner from '../assets/oneshow.jpg'; 
import oneshowSquare from '../assets/oneshow.jpg'; 
import logoZenial from '../assets/logo.png'; 
export default function OneWomanShowPage() {
  return (
    <div className="ow-container">
      <main className="ow-grid-layout">
        
       
        <div className="ow-block ow-text-desc">
          <h2>DESCRIPTION DE L'activité</h2>
          <p>
            Vous voulez rire ? Venez voir mon One Woman Show ! Vous ne serez pas déçu, 
            vous allez rire du début à la fin. Un spectacle unique, plein d'énergie, 
            d'anecdotes croustillantes et de bonne humeur partagée.
          </p>
        </div>

        
        <div className="ow-block ow-img-principale">
          <img src={oneshowBanner} alt="Spectacle de One Woman Show" />
        </div>

        
        <div className="ow-block ow-text-info">
          <h2>information suplémentaire</h2>
          <p>
            Dates des tournées, actus de dernière minute et surprises à venir... 
            Ne manquez rien des prochaines représentations près de chez vous.
          </p>
        </div>

        
        <div className="ow-block ow-img-secondaire">
          <img src={oneshowSquare} alt="Détails de la scène" />
        </div>

        
        <div className="ow-block ow-img-tertiaire mobile-only">
          <img src={logoZenial} alt="Logo de fin mobile" />
        </div>

      </main>
    </div>
  );
}