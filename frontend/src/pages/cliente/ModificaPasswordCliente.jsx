import { useState, useEffect } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import { getToken } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

// Componente per la modifica della password del cliente
const ModificaPasswordCliente = () => {
  // Stati per la modifica della password
  const [vecchiaPassword, setVecchiaPassword] = useState('');
  const [nuovaPassword, setNuovaPassword] = useState('');
  const [confermaPassword, setConfermaPassword] = useState('');
  // Stati per l'errore e il successo
  const [successo, setSuccesso] = useState('');
  const [errore, setErrore] = useState('');
  // Hook per la navigazione
  const navigate = useNavigate();
  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.title = 'Modifica Password - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';
  }, []);

  // Funzione per la modifica della password
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Verifica se le due password coincidono
    if (nuovaPassword !== confermaPassword) {
      setErrore('Le due password non coincidono');
      setSuccesso('');
      return;
    }

    try {
      // Invio della richiesta al backend per la modifica
      await axios.put(
        'http://localhost:3001/api/client/profilo/password',
        {
          vecchiaPassword,
          nuovaPassword
        },
        { headers }
      );
      setSuccesso('Password modificata con successo');
      setErrore('');
      setTimeout(() => navigate('/cliente/profilo'), 1000);
    } catch (err) {
      // Gestione degli errori
      setErrore('Password attuale errata o errore del server');
      setSuccesso('');
    }
  };

  return (
    <>
    {/* Navbar del cliente */}
      <NavbarCliente />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Modifica Password</h1>
        {/* Form per la modifica della password */}
          <div className="card shadow text-center mt-4 mb-4" style={{ maxWidth: '500px', margin: '0 auto', borderRadius: '20px' }}>
            <div className="card-body">
            <h5 className="card-title">Cambio Password</h5>
              {successo && <div className="alert alert-success">{successo}</div>}
              {errore && <div className="alert alert-danger">{errore}</div>}

              <form onSubmit={handleSubmit} className="mt-3">
                <div className="mb-3">
                  <label className="form-label fw-bold">Password attuale</label>
                  <input
                    type="password"
                    className="form-control"
                    value={vecchiaPassword}
                    onChange={(e) => setVecchiaPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Nuova password</label>
                  <input
                    type="password"
                    className="form-control"
                    pattern='^(?=.*[A-Z])(?=.*\d).{7,}$'
                    title='La password deve contenere almeno una lettera maiuscola, un numero e almeno 7 caratteri'
                    value={nuovaPassword}
                    onChange={(e) => setNuovaPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Conferma nuova password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={confermaPassword}
                    onChange={(e) => setConfermaPassword(e.target.value)}
                    required
                  />
                </div>
                {/* Bottoni per la modifica della password e l'annullamento */}
                <button type="submit" className="btn btn-success">
                  Cambia password
                </button>
                <button type="button" className="btn btn-danger ms-2" onClick={() => navigate('/cliente/profilo')}>
                  Annulla
                </button>
              </form>
            </div>
          </div>
      </div>
    </>
  );
};

export default ModificaPasswordCliente;
