import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { About } from './components/sections/About';
import { ActionPlan } from './components/sections/ActionPlan';
import { Contact } from './components/sections/Contact';
import { Events } from './components/sections/Events';
import { Gallery } from './components/sections/Gallery';
import { Hero } from './components/sections/Hero';
import { Stories } from './components/sections/Stories';
import { Team } from './components/sections/Team';
import { Tracks } from './components/sections/Tracks';
import { Vision } from './components/sections/Vision';
import { Preloader } from './components/ui/Preloader';
import { ScrollProgress } from './components/ui/ScrollProgress';

function App() {
  return (
    <>
      <Preloader />
      <div className="th-grid relative min-h-screen bg-canvas">
        <ScrollProgress />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <Vision />
            <About />
            <Tracks />
            <ActionPlan />
            <Events />
            <Gallery />
            <Team />
            <Stories />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
