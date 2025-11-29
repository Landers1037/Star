import React from 'react';
import { useStore } from '../store/useStore';
import html2canvas from 'html2canvas';

export function ConfigPanel() {
  const { 
    is3D, toggleMode, 
    showOrbits, toggleOrbits, 
    orbitStyle, setOrbitStyle,
    timeScale, setTimeScale,
    isPlaying, togglePlay,
    currentDate 
  } = useStore();

  const handleScreenshot = () => {
    html2canvas(document.body).then(canvas => {
      const link = document.createElement('a');
      link.download = `solar-system-${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="config-panel">
      <h2>Solar System Controls</h2>
      
      <div className="control-group">
        <div className="toggle-row">
          <label>View Mode: {is3D ? '3D' : '2D'}</label>
        </div>
        <button className="btn" onClick={toggleMode}>
          Switch to {is3D ? '2D' : '3D'}
        </button>
      </div>

      <div className="control-group">
        <label>Simulation Status: {isPlaying ? 'Running' : 'Paused'}</label>
        <button className="btn" onClick={togglePlay}>
          {isPlaying ? 'Pause' : 'Resume'}
        </button>
        
        <label style={{marginTop: '10px'}}>Speed: {timeScale} days/sec</label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          step="1" 
          value={timeScale} 
          onChange={(e) => setTimeScale(Number(e.target.value))} 
        />
        <div style={{ display: 'flex', gap: '5px' }}>
          <button className="btn secondary" onClick={() => setTimeScale(1)}>1x</button>
          <button className="btn secondary" onClick={() => setTimeScale(10)}>10x</button>
          <button className="btn secondary" onClick={() => setTimeScale(100)}>100x</button>
        </div>
      </div>

      <div className="control-group">
        <label>Orbits</label>
        <button className="btn" onClick={toggleOrbits}>
          {showOrbits ? 'Hide Orbits' : 'Show Orbits'}
        </button>
        {showOrbits && (
          <div style={{ marginTop: '5px', display: 'flex', gap: '5px' }}>
            <button 
              className="btn secondary"
              style={{ background: orbitStyle === 'solid' ? 'var(--accent-color)' : '' }}
              onClick={() => setOrbitStyle('solid')}
            >
              Solid
            </button>
            <button 
              className="btn secondary"
              style={{ background: orbitStyle === 'dotted' ? 'var(--accent-color)' : '' }}
              onClick={() => setOrbitStyle('dotted')}
            >
              Dotted
            </button>
          </div>
        )}
      </div>

      <div className="control-group">
        <label>Date</label>
        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '10px' }}>
          {currentDate.toLocaleDateString()}
        </div>
      </div>

      <div className="control-group">
        <button className="btn" onClick={handleScreenshot}>
          Take Screenshot
        </button>
      </div>
    </div>
  );
}
