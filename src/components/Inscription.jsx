import React from 'react';

export default function Inscription() {
  return (
    <div style={{ padding: '40px', textAlign: 'center', minHeight: '60vh' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#333' }}>
        Créer un compte Zen'ial
      </h2>
      <p style={{ color: '#666', fontSize: '1.2rem', marginBottom: '30px' }}>
        Rejoins la communauté pour suivre toutes les nouveautés !
      </p>
      
      {/* Petit aperçu de formulaire pour faire joli en attendant tes vrais champs */}
      <form style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Votre nom" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <input type="email" placeholder="Votre adresse e-mail" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <input type="password" placeholder="Votre mot de passe" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <button type="submit" style={{ padding: '12px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
          S'inscrire
        </button>
      </form>
    </div>
  );
}