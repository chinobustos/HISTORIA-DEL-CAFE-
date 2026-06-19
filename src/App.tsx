import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { BeanDashboard } from './components/BeanDashboard';
import { OriginMap } from './components/OriginMap';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <Timeline />
        <BeanDashboard />
        <OriginMap />
      </main>
      <Footer />
    </div>
  );
}

export default App;
