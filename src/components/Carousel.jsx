import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Import des styles de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import './Carousel.css'; 
import photo1000 from '../assets/photo_1000.jpg';
import oneshow from '../assets/oneshow.jpg';
import logo from '../assets/logo.png';

const ACTIVITIES = [
  {
    id: 1,
    title: "Les livres",
    description: "livre",
    image: photo1000
  },
  {
    id: 2,
    title: "One Woman Show",
    description: "vous voulez rire ? venez voir mon one show  vous ne serez pas déçu vous allez rire du début à la fin",
    image: oneshow
  },
  {
    id: 3,
    title: "Activités de Zen'ial",
    description: "vous voulez découvrir les activités de zen'ial ?",
    image: logo
  }
];

export default function Carousel() {
  
  const [activeIndex, setActiveIndex] = useState(1);

  return (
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
              <div className={`card ${isActive ? 'card-active' : ''}`}>
                <img src={activity.image} alt={activity.title} />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Zone de texte dynamique basée sur la slide du milieu */}
      <div className="activity-info">
        <h3>{ACTIVITIES[activeIndex]?.title}</h3>
        <p>{ACTIVITIES[activeIndex]?.description}</p>
      </div>
    </div>
  );
}