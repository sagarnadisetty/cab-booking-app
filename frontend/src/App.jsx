import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'rider' });
  
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [rides, setRides] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) fetchRideHistory();
  }, [user]);

  const fetchRideHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/rides/history/${user.id}`);
      setRides(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? 'register' : 'login';
    try {
      const res = await axios.post(`${API_URL}/auth/${endpoint}`, formData);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      setMessage('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Authentication failed');
    }
  };

  const handleBookRide = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/rides/book`, {
        riderId: user.id,
        pickup,
        dropoff
      });
      setMessage(`Ride Booked! Estimated Fare: $${res.data.fare}`);
      setPickup('');
      setDropoff('');
      fetchRideHistory();
    } catch (err) {
      setMessage('Failed to book ride');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setRides([]);
  };

  if (!user) {
    return (
      <div className="container">
        <h2>{isRegister ? 'Create an Account' : 'Login to CabBooking'}</h2>
        {message && <p style={{ color: 'red' }}>{message}</p>}
        <form onSubmit={handleAuth}>
          {isRegister && (
            <input type="text" placeholder="Name" required 
              onChange={e => setFormData({...formData, name: e.target.value})} />
          )}
          <input type="email" placeholder="Email" required 
            onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" required 
            onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit">{isRegister ? 'Sign Up' : 'Log In'}</button>
        </form>
        <p style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Already have an account? Login' : 'New here? Create an account'}
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Welcome, {user.name}!</h3>
        <button onClick={handleLogout} style={{ width: 'auto', padding: '5px 10px' }}>Logout</button>
      </div>
      
      {message && <p style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}

      <form onSubmit={handleBookRide}>
        <h4>Book a Ride</h4>
        <input type="text" placeholder="Pickup Location" value={pickup} required onChange={e => setPickup(e.target.value)} />
        <input type="text" placeholder="Drop Location" value={dropoff} required onChange={e => setDropoff(e.target.value)} />
        <button type="submit">Request Ride Now</button>
      </form>

      <hr style={{ margin: '20px 0' }} />
      <h4>Your Ride History</h4>
      {rides.length === 0 ? <p>No rides booked yet.</p> : rides.map(ride => (
        <div key={ride._id} className="ride-card">
          <p><strong>From:</strong> {ride.pickup} ➔ <strong>To:</strong> {ride.dropoff}</p>
          <p><strong>Fare:</strong> ${ride.fare} | <strong>Status:</strong> {ride.status}</p>
        </div>
      ))}
    </div>
  );
}

export default App;