import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AboutReact from './pages/AboutReact.jsx';
import ComponentsPage from './pages/ComponentsPage.jsx';
import HooksDemo from './pages/HooksDemo.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';
function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-container">
        {/* Main routes for all portfolio pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-react" element={<AboutReact />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/hooks" element={<HooksDemo />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
