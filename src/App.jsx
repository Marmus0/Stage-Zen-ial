import React from 'react';
import Header from './components/Header'; // On importe ton nouveau composant réutilisable
import Carousel from './components/Carousel';
import Footer from './components/Footer';
import './index.css'; // Import des styles globaux de structure

function App() {
  return (
    <div className="app-layout">
      {/* Ton composant Header indépendant et réutilisable */}
      <Header />

      {/* Contenu principal */}
      <main className="app-content">
        <Carousel />
      </main>

      {/* Pied de page */}
      <Footer />
    </div>
  );
}

export default App;