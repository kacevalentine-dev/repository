import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MorningBrief from './components/modules/MorningBrief';
import VisionBoard from './components/modules/VisionBoard';
import CareerHub from './components/modules/CareerHub';
import MusicHub from './components/modules/MusicHub';
import ClientWork from './components/modules/ClientWork';
import LifeOptimization from './components/modules/LifeOptimization';
import QuantumMindset from './components/modules/QuantumMindset';
import NightRoutine from './components/modules/NightRoutine';
import IdeaVault from './components/modules/IdeaVault';
import Analytics from './components/modules/Analytics';

const MODULE_MAP = {
  morning: MorningBrief,
  vision: VisionBoard,
  career: CareerHub,
  music: MusicHub,
  clients: ClientWork,
  life: LifeOptimization,
  quantum: QuantumMindset,
  night: NightRoutine,
  ideas: IdeaVault,
  analytics: Analytics,
};

export default function App() {
  const [activeModule, setActiveModule] = useState('morning');

  const ActiveComponent = MODULE_MAP[activeModule] || MorningBrief;

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      background: 'var(--bg-secondary)',
    }}>
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <main style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        background: 'var(--bg-secondary)',
      }}>
        <ActiveComponent />
      </main>
    </div>
  );
}
