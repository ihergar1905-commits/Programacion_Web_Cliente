import Navbar from './components/landing/Navbar.jsx';
import Hero from './components/landing/Hero.jsx';
import Features from './components/landing/Features.jsx';
import HowItWorks from './components/landing/HowItWorks.jsx';
import AppDemo from './components/landing/AppDemo.jsx';
import Footer from './components/landing/Footer.jsx';

// 🆕 M5: App ahora es la landing. Solo coloca las secciones en orden;
// la aplicación de la M3/M4 vive entera dentro de <AppDemo /> (RecipeApp.jsx)
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AppDemo />
      </main>
      <Footer />
    </>
  );
}

export default App;
