import React from 'react';
import './Zenial.css';

// Import de tes images (remplace par tes vrais fichiers)
import imagePrincipale from '../assets/sylvie.jpg'; // Première image verticale
import imageSecondaire from '../assets/logo.png'; // Deuxième image
import imageTertiaire from '../assets/logo.png'; // Troisième image tout en bas sur mobile

export default function ZenialPage() {
  return (
    <div className="zn-container">
      <main className="zn-content">
        
        {/* BLOC 1 : Image Principale + Description */}
        <section className="zn-section-first">
          <div className="zn-img-wrapper principal">
            <img src={imagePrincipale} alt="Activité Zen'ial principale" />
          </div>
          
          <div className="zn-text-block description">
            <h2>DESCRIPTION DE L'activité</h2>
            <p>
              Découvrez les ateliers et les activités de Zen'ial. Un espace dédié au bien-être, 
              au partage et au développement personnel. Venez participer à nos sessions interactives 
              et relaxantes adaptées à tous les niveaux. Blalala blalala blalala blalala blalala.
            </p>
          </div>
        </section>

        {/* BLOC 2 : Informations supplémentaires + Image Secondaire */}
        <section className="zn-section-second">
          <div className="zn-text-block info-sup">
            <h2>information supplémentaire</h2>
            <p>
              Toutes les informations pratiques, les horaires de nos prochains événements 
              ainsi que les modalités d'inscription se trouvent ici. N'hésitez pas à nous 
              contacter pour toute question spécifique sur nos programmes.
            </p>
          </div>

          <div className="zn-img-wrapper secondaire">
            <img src={imageSecondaire} alt="Activité Zen'ial secondaire" />
          </div>
        </section>

        {/* BLOC 3 : Uniquement visible sur mobile (Troisième image tout en bas)
        <div className="zn-img-wrapper tertiaire mobile-only">
          <img src={imageTertiaire} alt="Activité Zen'ial détails" />
        </div> */}

      </main>
    </div>
  );
}