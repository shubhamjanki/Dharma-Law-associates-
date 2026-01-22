import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Team from './components/Team';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <PracticeAreas />
      <Team />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
