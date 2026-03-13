import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

// 1. Define the TrafficLightSimulator Component
const TrafficLightSimulator = () => {
  const [activeLight, setActiveLight] = useState('red');

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLight((prevLight) => {
        if (prevLight === 'red') return 'yellow';
        if (prevLight === 'yellow') return 'green';
        return 'red';
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="traffic-light">
        <div className={`light red ${activeLight === 'red' ? 'active' : ''}`} />
        <div className={`light yellow ${activeLight === 'yellow' ? 'active' : ''}`} />
        <div className={`light green ${activeLight === 'green' ? 'active' : ''}`} />
      </div>
      <style>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background-color: #282c34;
        }
        .traffic-light {
          width: 100px;
          height: 280px;
          background-color: #333;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          align-items: center;
          padding: 20px 0;
          box-shadow: 0 0 20px rgba(0,0,0,0.5);
        }
        .light {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: #111;
          transition: all 0.4s ease;
        }
        .red.active { background-color: #ff3b30; box-shadow: 0 0 30px #ff3b30; }
        .yellow.active { background-color: #ffcc00; box-shadow: 0 0 30px #ffcc00; }
        .green.active { background-color: #4cd964; box-shadow: 0 0 30px #4cd964; }
      `}</style>
    </div>
  );
};

// 2. Render the component to the DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TrafficLightSimulator />
  </React.StrictMode>
);