import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import icon from '../assets/images/marzybank_icon.jpg';

// Componente NavbarCliente
const NavbarCliente = () => {
  // Hook per la navigazione
  const navigate = useNavigate();

  // Funzione per il logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    // Barra di navigazione per il cliente
    <nav className="navbar navbar-expand-lg sticky-top navbar-dark bg-primary px-3">
      <Link className="navbar-brand" to="/cliente/dashboard">
        <img src={icon} alt="Logo" width="40" height="40" className="d-inline-block align-top ms-2" />
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCliente"
        aria-controls="navbarCliente"
        aria-expanded="false"
        aria-label="Toggle navigation"
        onClick={() => {
          const navbarCollapse = document.getElementById('navbarCliente');
          navbarCollapse.classList.toggle('show');
        }}
      >
        <span className="navbar-toggler-icon" />
      </button>

      <div className="collapse navbar-collapse" id="navbarCliente">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/cliente/dashboard">Dashboard</Link>
          </li>                  
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/cliente/nuova-transazione">Nuova Transazione</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/cliente/transazioni">Transazioni</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/cliente/profilo">Profilo</Link>
          </li>
          <li className="nav-item">
            <button className="btn btn-sm btn-danger ms-2 mt-1" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavbarCliente;
