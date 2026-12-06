import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { FunnelPrefill, SmartFunnelModal } from './components/SmartFunnelModal';

export function App() {
  const [funnelOpen, setFunnelOpen] = useState(false);
  const [funnelPrefill, setFunnelPrefill] = useState<FunnelPrefill | undefined>(
    undefined
  );

  const handleLaunchFunnel = (prefill?: FunnelPrefill) => {
    setFunnelPrefill(prefill);
    setFunnelOpen(true);
  };

  return (
    <>
      <LandingPage onLaunchFunnel={handleLaunchFunnel} />
      <SmartFunnelModal
        isOpen={funnelOpen}
        onClose={() => setFunnelOpen(false)}
        prefill={funnelPrefill}
      />
    </>
  );
}

export default App;
