import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import icon from '../assets/images/marzybank_icon.jpg';

// Componente NavbarAdmin
const NavbarAdmin = () => {
  // Hook per la navigazione
  const navigate = useNavigate();

  // Funzione per il logout
  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    // Barra di navigazione per l'admin
    <nav className="navbar navbar-expand-lg sticky-top navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/admin/dashboard">
        <img src={icon} alt="Logo" width="40" height="40" className="d-inline-block align-top ms-2" />
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarAdmin"
        aria-controls="navbarAdmin"
        aria-expanded="false"
        aria-label="Toggle navigation"
        onClick={() => {
          const navbarCollapse = document.getElementById('navbarAdmin');
          navbarCollapse.classList.toggle('show');
        }}
      >
        <span className="navbar-toggler-icon" />
      </button>

      <div className="collapse navbar-collapse" id="navbarAdmin">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/admin/dashboard">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/admin/clienti">Clienti</Link>
          </li>
          <li className="nav-item">  
            <Link className="nav-link ms-2" to="/admin/conti">Conti</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link ms-2" to="/admin/transazioni">Transazioni</Link>
          </li>
        </ul>
        <button className="btn btn-sm btn-danger ms-2" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default NavbarAdmin;
