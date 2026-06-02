import React from 'react';
import '../index.css'; // On garde uniquement les styles de structure

export default function Livres() {
  return (
    // 👈 ON RETIRE la div "app-layout" et le <Header /> d'ici
    // pour ne laisser que le contenu pur de la page !
    <div style={{ padding: '40px', textAlign: 'center', minHeight: '60vh' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#333' }}>
        Bienvenue sur la page Livres
      </h2>
      <p style={{ color: '#666', fontSize: '1.2rem' }}>
        Ici, tu pourras afficher toute la description de tes livres, des images, ou une boutique !
      </p>
    </div>
  );
}