import Craft from '@/components/Craft';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Roasts from '@/components/Roasts';
import Story from '@/components/Story';
import Visit from '@/components/Visit';
import { useReveal } from '@/hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Story />
        <Roasts />
        <Craft />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}

export default App;
