import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Property {
  id: number;
  title: string;
  price: number;
}

const App = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Note: We use the local backend port 5000 for now
    axios.get('http://localhost:5000/api/properties')
      .then(res => {
        setProperties(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>🏢 Property Admin Dashboard</h1>
      <hr />
      {loading ? (
        <p>Loading data from API...</p>
      ) : (
        <ul>
          {properties.map(prop => (
            <li key={prop.id} style={{ marginBottom: '10px' }}>
              <strong>{prop.title}</strong> — ${prop.price.toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;