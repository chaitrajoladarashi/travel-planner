import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

// Curated high-quality travel images from Unsplash
const TRIP_IMAGES = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1533929736458-ca588808c42c?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800'
];

const getTripImage = (name) => {
  if (!name) return TRIP_IMAGES[0];
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return TRIP_IMAGES[hash % TRIP_IMAGES.length];
};

const Dashboard = () => {
  const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const tripsData = JSON.parse(localStorage.getItem('trips') || '[]');
    setTrips(tripsData);
  }, []);

  const handleDelete = (idx) => {
    const tripsData = JSON.parse(localStorage.getItem('trips') || '[]');
    tripsData.splice(idx, 1);
    localStorage.setItem('trips', JSON.stringify(tripsData));
    setTrips(tripsData);
  };

  const handleUpdate = (idx) => {
    const tripsData = JSON.parse(localStorage.getItem('trips') || '[]');
    localStorage.setItem('editTrip', JSON.stringify({ ...tripsData[idx], idx }));
    navigate('/create-itinerary');
  };

  return (
    <div className="dashboard-container">
      <h2>Your Upcoming Adventures</h2>
      <div className="dashboard-header">
        <button className="btn gradient" onClick={() => navigate('/create-itinerary')}>+ Create New Trip</button>
      </div>
      <div className="trips-list">
        {trips.length === 0 ? (
          <div style={{color: 'var(--text-muted)'}}>No trips yet. Time to plan your next journey!</div>
        ) : (
          <div className="trips-grid">
            {trips.map((trip, idx) => (
              <div className="trip-card" key={idx}>
                <img src={getTripImage(trip.tripName || trip.endPlace)} alt="Destination" className="trip-card-bg" />
                <div className="trip-card-overlay"></div>
                <div className="trip-card-content">
                  <div className="trip-title">{trip.tripName || `Trip ${idx + 1}`}</div>
                  <div className="trip-details">
                    <span><b>From</b> {trip.startPlace}</span>
                    <span><b>To</b> {trip.endPlace}</span>
                    <span><b>Start</b> {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : ''}</span>
                    <span><b>End</b> {trip.endDate ? new Date(trip.endDate).toLocaleDateString() : ''}</span>
                  </div>
                  {trip.description && <div className="trip-description">{trip.description}</div>}
                  
                  <div className="trip-activities">
                    <b>Activities Planned ({trip.activities?.length || 0})</b>
                    {trip.activities && trip.activities.length > 0 ? (
                      <ul>
                        {trip.activities.map((act, i) => (
                          <li key={i}>
                            <div><b>{act.day || `Activity ${i+1}`}</b> - {act.name || act.activity}</div>
                            <div style={{fontSize: '0.8rem', marginTop: '0.3rem', color: 'rgba(255,255,255,0.6)'}}>
                              {act.location || 'No location'} • {act.datetime ? new Date(act.datetime).toLocaleString() : ''}
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div style={{color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem'}}>No activities logged yet.</div>
                    )}
                  </div>
                  
                  <div className="trip-actions">
                    <button className="btn edit" onClick={() => handleUpdate(idx)}>Edit Trip</button>
                    <button className="btn delete" onClick={() => handleDelete(idx)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;