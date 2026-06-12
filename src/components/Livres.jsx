import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Import des styles obligatoires de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import './Carousel.css'; 

// Import de tes images
import photo1000 from '../assets/photo_1000.jpg';
import bouge from '../assets/bouge.jpg';
import poaim from '../assets/poaim.jpg';
import poaim2 from '../assets/poaim2.jpg';
import sens from '../assets/sens.jpg';

// Données pour le Carrousel avec un lien propre à chaque livre
const ACTIVITIES = [
  {
    id: 1,
    title: "Les livres - Tome 1",
    description: "Découvrez mon livre, disponible dès maintenant.",
    image: photo1000,
    link: "https://www.amazon.fr/1000-fa%C3%A7ons-bouger-Sylvie-Zenial/dp/2382730064" // 👈 Remplace par le vrai lien
  },
  {
    id: 2,
    title: "Les livres - Édition Principale",
    description: "Cliquez sur le livre au centre pour l'acheter sur Amazon !",
    image: bouge,
    link: "https://www.amazon.fr/Cest-maintenant-quon-bouge-cul/dp/2322581887/ref=sr_1_6?dib=eyJ2IjoiMSJ9.OOiBsTqLiQTdyk6sk3hIE_M0qs495J2fLDKaAMXbURcVPA2ObTJR2HBjckvClEA2B9pGb9dtmOsZnVp0yaN3PA.ggtxSwE0_j8shefie0OftZ_iYUIp0BA93l2JmFy_a5s&dib_tag=se&qid=1780579470&refinements=p_27%3ASylvie+Zen%27ial&s=books&sr=1-6&text=Sylvie+Zen%27ial" 
  },
  {
    id: 3,
    title: "Les livres - Tome 2",
    description: "La suite de mes aventures littéraires.",
    image: poaim,
    link: "https://www.amazon.fr/Mes-PoAimes-Sylvie-Zenial/dp/2322595349/ref=sr_1_4?dib=eyJ2IjoiMSJ9.OOiBsTqLiQTdyk6sk3hIE_M0qs495J2fLDKaAMXbURcVPA2ObTJR2HBjckvClEA2B9pGb9dtmOsZnVp0yaN3PA.ggtxSwE0_j8shefie0OftZ_iYUIp0BA93l2JmFy_a5s&dib_tag=se&qid=1780579470&refinements=p_27%3ASylvie+Zen%27ial&s=books&sr=1-4&text=Sylvie+Zen%27ial" 
  },
  {
    id: 4,
    title: "Les livres - Tome 2 (Variante)",
    description: "La suite de mes aventures littéraires.",
    image: poaim2,
    link: "https://www.amazon.fr/Mes-PoAimes-2-Sylvie-Zenial/dp/2322635499/ref=sr_1_8?dib=eyJ2IjoiMSJ9.OOiBsTqLiQTdyk6sk3hIE_M0qs495J2fLDKaAMXbURcVPA2ObTJR2HBjckvClEA2B9pGb9dtmOsZnVp0yaN3PA.ggtxSwE0_j8shefie0OftZ_iYUIp0BA93l2JmFy_a5s&dib_tag=se&qid=1780579470&refinements=p_27%3ASylvie+Zen%27ial&s=books&sr=1-8&text=Sylvie+Zen%27ial" 
  },
  {
    id: 5,
    title: "Les livres - Tome 2 (Variante)",
    description: "La suite de mes aventures littéraires.",
    image: sens,
    link: "https://www.amazon.fr/Tout-sens-est-juste/dp/2322042668/ref=sr_1_5?dib=eyJ2IjoiMSJ9.OOiBsTqLiQTdyk6sk3hIE_M0qs495J2fLDKaAMXbURcVPA2ObTJR2HBjckvClEA2B9pGb9dtmOsZnVp0yaN3PA.ggtxSwE0_j8shefie0OftZ_iYUIp0BA93l2JmFy_a5s&dib_tag=se&qid=1780579470&refinements=p_27%3ASylvie+Zen%27ial&s=books&sr=1-5&text=Sylvie+Zen%27ial" 
  }
];

export default function LivrePage() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="page-maquette-strict">
      <h1 className="titre-maquette" style={{ textAlign: 'center', marginBottom: '30px' }}>
        Page livre
      </h1>

      {/* Zone du Carrousel */}
      <div className="carousel-container">
        <Swiper
          modules={[Navigation]}
          navigation={true}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={3}
          spaceBetween={30}
          loop={false}
          initialSlide={1}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="mySwiper"
        >
          {ACTIVITIES.map((activity) => (
            <SwiperSlide key={activity.id}>
              {({ isActive }) => (
                /* Si c'est le livre actif au centre, on utilise son lien spécifique */
                isActive ? (
                  <a 
                    href={activity.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="lien-maquette-livre"
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <div className="card card-active">
                      <img src={activity.image} alt={activity.title} />
                    </div>
                  </a>
                ) : (
                  /* Les livres sur les côtés restent normaux */
                  <div className="card">
                    <img src={activity.image} alt={activity.title} />
                  </div>
                )
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Zone de texte dynamique sous le carrousel */}
        <div className="activity-info" style={{ textAlign: 'center', marginTop: '20px' }}>
          <h3>{ACTIVITIES[activeIndex]?.title}</h3>
          <p>{ACTIVITIES[activeIndex]?.description}</p>
          
          {/* Bouton cliquable supplémentaire pour être sûr que les gens trouvent le lien */}
          <div style={{ marginTop: '15px' }}>
            <a 
              href={ACTIVITIES[activeIndex]?.link} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#FF9900', // Couleur orange Amazon
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '5px',
                fontWeight: 'bold',
                fontSize: '0.9em'
              }}
            >
              Acheter ce livre sur Amazon →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}