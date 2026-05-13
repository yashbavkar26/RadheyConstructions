import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Properties from './components/Properties';
import About from './components/About';
import Promise from './components/Promise';
import LivingBetter from './components/LivingBetter';
import Hospitality from './components/Hospitality';
import Testimonials from './components/Testimonials';
import Press from './components/Press';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full">
      <Navbar />
      <Hero />
      <Properties />
      <About />
      <Promise />
      <LivingBetter />
      <Hospitality />
      <Testimonials />
      <Press />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
