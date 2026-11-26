import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Tracks } from './components/sections/Tracks';
import { Events } from './components/sections/Events';
import { Gallery } from './components/sections/Gallery';
import { Team } from './components/sections/Team';
import { Contact } from './components/sections/Contact';
import { ScrollProgress } from './components/ui/ScrollProgress';

function App() {
  return (
    <div className="relative min-h-screen bg-canvas">
      <ScrollProgress />
      <div className="paper-grain pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Tracks />
          <Events />
          <Gallery />
          <Team />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
