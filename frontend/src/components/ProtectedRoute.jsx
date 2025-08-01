import { Navigate } from 'react-router-dom';
import { isAuthenticated, getRuolo } from '../services/authService';

// Componente per la protezione delle rotte
const ProtectedRoute = ({ children, ruoloRichiesto }) => {
  // Controlla se l'utente è autenticato
  if (!isAuthenticated()) {
    return <Navigate to="/" />;
  }

  // Controlla se l'utente ha il ruolo richiesto
  const ruoloUtente = getRuolo();
  if (ruoloUtente !== ruoloRichiesto) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
