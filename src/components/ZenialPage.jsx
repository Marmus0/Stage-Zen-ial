import React from 'react';
import './Zenial.css';

import imagePrincipale from '../assets/sylvie.jpg'; 
import imageSecondaire from '../assets/logo.png';   
// 1. On importe la vidéo avec son nouveau nom sans espace
import maVideoVerticale from '../assets/video.mp4'; 

export default function ZenialPage() {
  return (
    <div className="zn-container">
      <main className="zn-grid-layout">
        
        {/* BLOC IMAGE 1 : Photo principale (Sylvie) */}
        <div className="zn-img-wrapper zn-main-img">
          <img src={imagePrincipale} alt="Activité Zen'ial principale" />
        </div>
        
        {/* BLOC TEXTE 1 : Description de l'activité */}
        <div className="zn-text-block zn-desc-text">
          <h2>DESCRIPTION DE L'activité</h2>
          <p>
            Découvrez les ateliers et les activités de Zen'ial. Un espace dédié au bien-être, 
            au partage et au développement personnel. Venez participer à nos sessions interactives 
            et relaxantes adaptées à tous les niveaux.
          </p>
        </div>

        {/* BLOC TEXTE 2 : Informations supplémentaires */}
        <div className="zn-text-block zn-info-text">
          <h2>Information supplémentaire</h2>
          <p>
            Toutes les informations pratiques, les horaires de nos prochains événements 
            ainsi que les modalités d'inscription se trouvent ici. N'hésitez pas à nous 
            contacter pour toute question spécifique sur nos programmes.
          </p>
        </div>

        {/* BLOC IMAGE 2 (Seulement le Logo maintenant) */}
        <div className="zn-img-wrapper zn-side-img">
          <img src={imageSecondaire} alt="Activité Zen'ial secondaire" />
        </div>

        {/* LA VIDÉO DEVENUE INDÉPENDANTE (Placée juste après) */}
        <video 
          controls 
          className="zn-vertical-video"
          playsInline
        >
          <source src={maVideoVerticale} type="video/mp4" />
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>

      </main>
    </div>
  );
}