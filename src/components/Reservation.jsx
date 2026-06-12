import React, { useState } from 'react';
import './Reservation.css';

export default function ReservationPage() {
  // 1. Liste des activités disponibles
  const activities = [
    { id: 'zenial', name: "Atelier Bien-être Zen'ial" },
    { id: 'oneshow', name: "One Woman Show - Placement Répétition" },
    { id: 'coaching', name: "Coaching Privé / Consultation" }
  ];

  // 2. Simulation de créneaux horaires sur une semaine
  const weeklySlots = [
    { day: 'Lundi', date: '15 Juin', slots: ['09:00', '10:30', '14:00', '16:30'] },
    { day: 'Mardi', date: '16 Juin', slots: ['10:00', '11:30', '15:00', '17:30'] },
    { day: 'Mercredi', date: '17 Juin', slots: ['09:00', '14:00', '15:30', '18:00'] },
    { day: 'Jeudi', date: '18 Juin', slots: ['11:00', '13:30', '16:00', '19:00'] },
    { day: 'Vendredi', date: '19 Juin', slots: ['09:30', '11:00', '14:30', '16:00'] },
  ];

  // États React pour gérer le choix de l'utilisateur
  const [selectedActivity, setSelectedActivity] = useState(activities[0].id);
  const [selectedDay, setSelectedDay] = useState(weeklySlots[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  // Gestion de la soumission du formulaire
  const handleBooking = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert("Veuillez sélectionner un créneau horaire !");
      return;
    }
    setIsBooked(true);
  };

  return (
    <div className="rdv-container">
      <main className="rdv-card">
        
        {/* En-tête de la page */}
        <div className="rdv-header">
          <h2>Réserver votre créneau</h2>
          <p>Sélectionnez votre activité, votre date et l'horaire de votre choix.</p>
        </div>

        {isBooked ? (
          /* Écran de succès une fois validé */
          <div className="rdv-success-box">
            <div className="success-icon">✓</div>
            <h3>Réservation Confirmée !</h3>
            <p>
              Merci ! Votre demande pour <strong>{activities.find(a => a.id === selectedActivity)?.name}</strong> 
              le {selectedDay.day} {selectedDay.date} à {selectedSlot} a bien été enregistrée.
            </p>
            <button className="rdv-btn-reset" onClick={() => { setIsBooked(false); setSelectedSlot(''); }}>
              Prendre un autre rendez-vous
            </button>
          </div>
        ) : (
          /* Formulaire de réservation */
          <form onSubmit={handleBooking} className="rdv-form">
            
            {/* ÉTAPE 1 : Choix de la prestation */}
            <div className="rdv-section">
              <label className="rdv-label">1. Choisissez votre activité</label>
              <select 
                className="rdv-select" 
                value={selectedActivity} 
                onChange={(e) => setSelectedActivity(e.target.value)}
              >
                {activities.map(act => (
                  <option key={act.id} value={act.id}>{act.name}</option>
                ))}
              </select>
            </div>

            {/* ÉTAPE 2 : Choix du Jour (Navigation Horizontale) */}
            <div className="rdv-section">
              <label className="rdv-label">2. Sélectionnez le jour</label>
              <div className="rdv-days-grid">
                {weeklySlots.map((item) => (
                  <button
                    type="button"
                    key={item.day}
                    className={`rdv-day-btn ${selectedDay.day === item.day ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedDay(item);
                      setSelectedSlot(''); // Reset le créneau si on change de jour
                    }}
                  >
                    <span className="day-name">{item.day}</span>
                    <span className="day-date">{item.date}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ÉTAPE 3 : Choix de l'Heure (Apparaît selon le jour choisi) */}
            <div className="rdv-section">
              <label className="rdv-label">3. Choisissez l'horaire pour le {selectedDay.day}</label>
              <div className="rdv-slots-grid">
                {selectedDay.slots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    className={`rdv-slot-btn ${selectedSlot === slot ? 'active' : ''}`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* ÉTAPE 4 : Informations Client */}
            <div className="rdv-section rdv-inputs-row">
              <div>
                <label className="rdv-label">Nom complet</label>
                <input type="text" className="rdv-input" placeholder="Votre nom" required />
              </div>
              <div>
                <label className="rdv-label">Adresse Email</label>
                <input type="email" className="rdv-input" placeholder="votre@email.com" required />
              </div>
            </div>

            {/* Bouton de Validation final */}
            <button type="submit" className="rdv-submit-btn">
              Confirmer le rendez-vous
            </button>

          </form>
        )}

      </main>
    </div>
  );
}