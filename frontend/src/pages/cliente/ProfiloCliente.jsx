import { useEffect, useState } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import { getToken } from '../../services/authService';
import moment from 'moment';
import { Link } from 'react-router-dom';

// Componente per la visualizzazione del profilo del cliente
const ProfiloCliente = () => {
  // Stato per il profilo del cliente
  const [cliente, setCliente] = useState(null);
  // Stato per l'errore
  const [errore, setErrore] = useState('');

  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.title = 'Profilo Cliente - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';
    // Funzione per il caricamento del profilo
    const fetchProfilo = async () => {
      try {
        // Recupero del profilo dal backend
        const res = await axios.get('http://localhost:3001/api/client/profilo', { headers });
        setCliente(res.data);
      } catch (err) {
        // Gestione degli errori
        setErrore('Errore nel caricamento del profilo');
      }
    };

    // Chiamata alla funzione per il caricamento del profilo
    fetchProfilo();
  }, []);

  return (
    <>
    {/* Navbar Cliente */}
      <NavbarCliente />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Profilo Cliente</h1>

        {errore && <div className="alert alert-danger">{errore}</div>}

        {/* Visualizzazione dei dati del profilo */}
        {cliente ? (
          <div className="card mt-3 shadow w-50 mx-auto">
            <div className="card-body">
              <h5 className="card-title">Dati Personali</h5>
              <p><strong>Nome:</strong> {cliente.nome}</p>
              <p><strong>Cognome:</strong> {cliente.cognome}</p>
              <p><strong>Email:</strong> {cliente.email}</p>
              <p><strong>Telefono:</strong> {cliente.telefono}</p>
              <p><strong>Data di nascita:</strong> {moment(cliente.dataNascita).format('DD/MM/YYYY')} </p>
              <p><strong>Sesso:</strong> {cliente.sesso}</p>
              <p><strong>Indirizzo:</strong> {cliente.indirizzo}</p>
            </div>
          </div>
        ) : (
          <p>Caricamento in corso...</p>
        )}
        {/* Link per la modifica del profilo e della password */}
        <div className="m-4 text-center">
            <Link to="/cliente/modifica-profilo" className="btn btn-danger mt-3">
                Modifica Profilo
            </Link>
            <Link to="/cliente/modifica-password" className="btn btn-warning mt-3 ms-3">
                Modifica Password
            </Link>
        </div> 
      </div>
    </>
  );
};

export default ProfiloCliente;
