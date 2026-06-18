import { NavLink } from 'react-router-dom';
import ulsanLogo from '../assets/ulsan-logo.jpg';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo logo-with-image">
        <img src={ulsanLogo} alt="Ulsan College logo" />
        <span>Ravin & Nishan Portfolio</span>
      </div>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about-react">About React</NavLink>
        <NavLink to="/components">Components</NavLink>
        <NavLink to="/hooks">Hooks</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
