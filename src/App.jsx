import React from 'react';
import ConverterCard from './components/ConverterCard';
import './App.css'

function App() {
  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* World Map Background Implied via CSS or Abstract Shapes */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")', // Placeholder Map
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.1,
        filter: 'invert(1)', // Make it light on dark bg
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>

      <div style={{ zIndex: 1, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <ConverterCard />
      </div>
    </div>
  );
}

export default App;
