import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Tracks } from './components/sections/Tracks';
import { Events } from './components/sections/Events';
import { Gallery } from './components/sections/Gallery';
import { Team } from './components/sections/Team';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-surface-0 dark:bg-surface-0">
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
  );
}

export default App;
