import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import SiteBackground from './components/SiteBackground';
import Navbar from './components/Navbar';
import SectionNav from './components/SectionNav';
import Hero from './components/sections/Hero';
import AboutMe from './components/sections/AboutMe';
import TechStack from './components/sections/TechStack';
import FeaturedProjects from './components/sections/FeaturedProjects';
import DesignProjects from './components/sections/DesignProjects';
import Contact from './components/sections/Contact';

function App() {
  return (
    <ThemeProvider>
      <ModalProvider>
        <SiteBackground />
        <Navbar />
        <SectionNav />
        <div className="relative z-10 min-h-screen">
          <Hero />
          <AboutMe />
          <TechStack />
          <FeaturedProjects />
          <DesignProjects />
          <Contact />
        </div>
      </ModalProvider>
    </ThemeProvider>
  );
}

export default App;