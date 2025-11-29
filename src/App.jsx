import React, { Suspense } from 'react';
import { SolarSystemCanvas } from './components/SolarSystemCanvas';
import { ConfigPanel } from './components/ConfigPanel';

function App() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', background: 'black' }}>
      <ConfigPanel />
      <Suspense fallback={<div style={{ color: 'white', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>Loading Solar System...</div>}>
        <SolarSystemCanvas />
      </Suspense>
    </div>
  );
}

export default App;
