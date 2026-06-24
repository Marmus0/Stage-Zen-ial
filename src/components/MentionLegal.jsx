import React from 'react';
import './MentionLegal.css';

export default function MentionLegal() {
  return (
    <div className="ml-container">
      <main className="ml-content">
        <h1>Mentions Légales</h1>
        <p className="ml-subtitle">En vigueur au 18 juin 2026</p>

        <section className="ml-section">
          <h2>1. Édition du site</h2>
          <p>
            Le présent site internet est édité par :
          </p>
          <p>
            <strong>Zen'ial</strong>, Entreprise Individuelle représentée par Sylvie Fortin, 
            résidant à cholet, de nationalité Française.
          </p>
          <p><strong>SIRET :</strong> </p>
          <p><strong>Adresse e-mail :</strong> zenial.sylvie@gmail.com</p>
        </section>

        <section className="ml-section">
          <h2>2. Hébergement</h2>
          <p>
            Le site est hébergé par la société <strong></strong>.
          </p>
          <p>
            Adresse de l'hébergeur : .
          </p>
        </section>

        <section className="ml-section">
          <h2>3. Directeur de la publication</h2>
          <p>
            La directrice de la publication du site est Sylvie Fortin, en sa qualité de responsable légale de la marque Zen'ial.
          </p>
        </section>

        <section className="ml-section">
          <h2>4. Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus présents sur ce site (textes, logos, images, graphismes, vidéos, icônes) 
            sont la propriété exclusive de Zen'ial ou de leurs auteurs respectifs.
          </p>
          <p>
            Toute reproduction, distribution ou modification de ces éléments est strictement interdite sans un accord écrit préalable.
          </p>
        </section>

        <section className="ml-section">
          <h2>5. Collecte des données (RGPD)</h2>
          <p>
            Les informations recueillies via les formulaires (inscription, réservation) sont enregistrées dans un fichier informatisé 
            uniquement pour la gestion des rendez-vous et des contacts.
          </p>
          <p>
            Conformément à la loi, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles en contactant : zenial.sylvie@gmail.com.
          </p>
        </section>
      </main>
    </div>
  );
}