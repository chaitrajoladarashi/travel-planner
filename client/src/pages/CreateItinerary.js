import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateItinerary.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format } from 'date-fns';

const initialActivity = {
  day: '',
  dateTime: null,
  activity: '',
  transport: '',
  location: '',
  stay: ''
};

const CreateItinerary = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [trip, setTrip] = useState({
    name: '',
    startPlace: '',
    endPlace: '',
    startDate: null,
    endDate: null,
    description: ''
  });
  const [activities, setActivities] = useState([]);
  const [activity, setActivity] = useState(initialActivity);
  const [editingActivityIdx, setEditingActivityIdx] = useState(null);
  const [saving, setSaving] = useState(false);
  const [tripError, setTripError] = useState('');
  const [activityError, setActivityError] = useState('');
  const [editTripIdx, setEditTripIdx] = useState(null);

  useEffect(() => {
    const editTrip = JSON.parse(localStorage.getItem('editTrip') || 'null');
    if (editTrip) {
      setTrip({
        name: editTrip.name || editTrip.tripName || '',
        startPlace: editTrip.startPlace || '',
        endPlace: editTrip.endPlace || '',
        startDate: editTrip.startDate ? new Date(editTrip.startDate) : null,
        endDate: editTrip.endDate ? new Date(editTrip.endDate) : null,
        description: editTrip.description || ''
      });
      setActivities(
        (editTrip.activities || []).map(a => ({
          ...a,
          dateTime: a.dateTime || a.datetime ? new Date(a.dateTime || a.datetime) : null,
          activity: a.activity || a.name || ''
        }))
      );
      setEditTripIdx(editTrip.idx);
      localStorage.removeItem('editTrip');
    }
  }, []);

  const isTripValid = trip.name && trip.startPlace && trip.endPlace && trip.startDate && trip.endDate;
  const isActivityValid = activity.activity && activity.location;

  const handleTripChange = (e) => setTrip({ ...trip, [e.target.name]: e.target.value });
  const handleTripDateChange = (date, field) => setTrip({ ...trip, [field]: date });
  const handleActivityChange = (e) => setActivity({ ...activity, [e.target.name]: e.target.value });
  const handleActivityDateChange = (date) => setActivity({ ...activity, dateTime: date });

  const handleAddActivity = () => {
    if (isActivityValid) {
      if (editingActivityIdx !== null) {
        const updated = [...activities];
        updated[editingActivityIdx] = activity;
        setActivities(updated);
        setEditingActivityIdx(null);
      } else {
        setActivities([...activities, activity].sort((a,b) => (a.dateTime || 0) - (b.dateTime || 0)));
      }
      setActivity(initialActivity);
      setActivityError('');
    } else {
      setActivityError('Activity name and location are required.');
    }
  };

  const handleEditActivity = (idx) => {
    setActivity(activities[idx]);
    setEditingActivityIdx(idx);
  };

  const handleDeleteActivity = (idx) => {
    const updated = [...activities];
    updated.splice(idx, 1);
    setActivities(updated);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (isTripValid) { setStep(2); setTripError(''); } 
    else { setTripError('Please fill all required trip fields.'); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const tripsData = JSON.parse(localStorage.getItem('trips') || '[]');
    const tripObj = {
      tripName: trip.name, startPlace: trip.startPlace, endPlace: trip.endPlace,
      startDate: trip.startDate, endDate: trip.endDate, description: trip.description,
      activities: activities.map(a => ({ ...a, name: a.activity, datetime: a.dateTime }))
    };
    if (editTripIdx !== null && tripsData[editTripIdx]) tripsData[editTripIdx] = tripObj;
    else tripsData.push(tripObj);
    localStorage.setItem('trips', JSON.stringify(tripsData));
    setTimeout(() => { setSaving(false); navigate('/dashboard'); }, 800);
  };

  return (
    <div className="create-itinerary-container">
      
      {/* LEFT SIDE: Input Forms */}
      <div className="create-itinerary-left">
        {step === 1 ? (
          <form className="create-itinerary-form" onSubmit={handleNext}>
            <h2 className="create-itinerary-title">Trip Settings</h2>
            <label>Trip Name *
              <input name="name" value={trip.name} onChange={handleTripChange} required placeholder="e.g. Kyoto Getaway" />
            </label>
            <label>Origin *
              <input name="startPlace" value={trip.startPlace} onChange={handleTripChange} required placeholder="Departure City" />
            </label>
            <label>Destination *
              <input name="endPlace" value={trip.endPlace} onChange={handleTripChange} required placeholder="Arrival City" />
            </label>
            <label>Dates *
              <div style={{display:'flex', gap:'1rem'}}>
                <DatePicker selected={trip.startDate} onChange={date => handleTripDateChange(date, 'startDate')} dateFormat="MM/dd/yyyy" placeholderText="Start Date" className="create-itinerary-datepicker" required />
                <DatePicker selected={trip.endDate} onChange={date => handleTripDateChange(date, 'endDate')} dateFormat="MM/dd/yyyy" placeholderText="End Date" className="create-itinerary-datepicker" required minDate={trip.startDate} />
              </div>
            </label>
            <label>Trip Description
              <textarea name="description" value={trip.description} onChange={handleTripChange} placeholder="Describe the vibe of this trip..." />
            </label>
            {tripError && <div style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>{tripError}</div>}
            <button type="submit" className="create-itinerary-btn-main" disabled={!isTripValid}>Save & Continue to Itinerary</button>
          </form>
        ) : (
          <form className="create-itinerary-form" onSubmit={handleSave}>
            <h2 className="create-itinerary-title">Build Itinerary</h2>
            <div className="create-itinerary-activity-fields">
              <label>Activity Name *
                <input name="activity" value={activity.activity} onChange={handleActivityChange} placeholder="e.g. Fushimi Inari Shrine" />
              </label>
              <label>Location *
                <input name="location" value={activity.location} onChange={handleActivityChange} placeholder="e.g. Kyoto, Japan" />
              </label>
              <label>Date & Time
                <DatePicker selected={activity.dateTime} onChange={handleActivityDateChange} showTimeSelect dateFormat="MM/dd/yyyy, h:mm aa" placeholderText="Select Time" className="create-itinerary-datepicker" minDate={trip.startDate} maxDate={trip.endDate} />
              </label>
              <label>Mode of Transport
                <input name="transport" value={activity.transport} onChange={handleActivityChange} placeholder="e.g. Train, Walk" />
              </label>
              <label>Stay / Hotel
                <input name="stay" value={activity.stay} onChange={handleActivityChange} placeholder="Accommodation" />
              </label>
              <button type="button" className="create-itinerary-btn-main" style={{background: 'var(--primary)', marginTop:'0.5rem'}} onClick={handleAddActivity} disabled={!isActivityValid}>
                {editingActivityIdx !== null ? '✓ Update Activity' : '+ Add to Timeline'}
              </button>
              {activityError && <div style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>{activityError}</div>}
            </div>
            <div style={{display:'flex', gap:'1rem', marginTop:'2rem'}}>
              <button type="button" className="create-itinerary-btn-secondary" style={{flex:1}} onClick={() => setStep(1)}>Back to Settings</button>
              <button type="submit" className="create-itinerary-btn-main" style={{flex:1, margin:0}} disabled={saving}>{saving ? 'Finalizing...' : 'Complete Trip'}</button>
            </div>
          </form>
        )}
      </div>

      {/* RIGHT SIDE: Live Timeline Preview */}
      <div className="create-itinerary-right">
        <h2 className="timeline-header">{trip.name || 'Your Journey'}</h2>
        {activities.length === 0 ? (
          <div className="timeline-empty">Add activities on the left to watch your journey timeline build in real-time.</div>
        ) : (
          <div className="timeline">
            {activities.map((a, idx) => (
              <div className="timeline-item" key={idx}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">
                    {a.dateTime ? format(a.dateTime, 'MMM do, yyyy - h:mm a') : 'Unscheduled'}
                  </div>
                  <div className="timeline-title">{a.activity}</div>
                  <div className="timeline-details">
                    <span><b>📍 Location:</b> {a.location}</span>
                    {a.transport && <span><b>🚌 Transport:</b> {a.transport}</span>}
                    {a.stay && <span><b>🏨 Stay:</b> {a.stay}</span>}
                  </div>
                  <div className="timeline-actions">
                    <button className="timeline-btn edit" onClick={() => handleEditActivity(idx)}>Edit</button>
                    <button className="timeline-btn delete" onClick={() => handleDeleteActivity(idx)}>Remove</button>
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

export default CreateItinerary;