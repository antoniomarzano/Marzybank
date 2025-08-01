import { use, useEffect, useState } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import { getToken } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

// Componente per la modifica del profilo del cliente
const ModificaProfiloCliente = () => {
  // Stato per il cliente
  const [cliente, setCliente] = useState(null);
  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');
  // Hook per la navigazione
  const navigate = useNavigate();

  // Stati per l'indirizzo
  const [indirizzoVia, setIndirizzoVia] = useState('');
  const [indirizzoCap, setIndirizzoCap] = useState('');
  const [indirizzoComune, setIndirizzoComune] = useState('');
  const [indirizzoProvincia, setIndirizzoProvincia] = useState('');

  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.title = 'Modifica Profilo Cliente - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';

    // Funzione per il caricamento del profilo
    const fetchProfilo = async () => {
      try {
        // Recupero del profilo dal backend
        const res = await axios.get('http://localhost:3001/api/client/profilo', { headers });
        setCliente(res.data);
      } catch (err) {
        // Gestione degli errori
        setErrore('Errore nel caricamento dei dati');
      }
    };

    // Chiamata al caricamento
    fetchProfilo();
  }, []);

  useEffect(() => {
    // Se il profilo è stato caricato, estrai i dati dell'indirizzo
    if (cliente) {
      const { indirizzo } = cliente;
      const [via, cap, comune, provincia] = indirizzo.split(', ');
      setIndirizzoVia(via);
      setIndirizzoCap(cap);
      setIndirizzoComune(comune);
      setIndirizzoProvincia(provincia);
    }
  }, [cliente]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'indirizzoVia') {
      setIndirizzoVia(value);
    } else if (name === 'indirizzoCap') {
      setIndirizzoCap(value);
    } else if (name === 'indirizzoComune') {
      setIndirizzoComune(value);
    } else if (name === 'indirizzoProvincia') {
      setIndirizzoProvincia(value);
    }
    else {
      setCliente({ ...cliente, [name]: value });
    }
  };

  // Funzione per la modifica del profilo
  const handleSubmit = async (e) => {
    e.preventDefault();
    const indirizzo = `${indirizzoVia}, ${indirizzoCap}, ${indirizzoComune}, ${indirizzoProvincia}`;
    const dati = { ...cliente, indirizzo: indirizzo };
    try {
      // Invio dei dati al backend per la modifica
      await axios.put('http://localhost:3001/api/client/profilo', dati, { headers });
      setSuccesso('Profilo aggiornato con successo');
      setErrore('');
      setTimeout(() => navigate('/cliente/profilo'), 1000);
    } catch (err) {
      // Gestione degli errori
      setErrore('Errore durante l\'aggiornamento del profilo');
      setSuccesso('');
    }
  };

  return (
    <>
    {/* Navbar del cliente */}
      <NavbarCliente />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Modifica Info Profilo</h1>
        {/* Card per la modifica del profilo */}
          <div className="card shadow text-center mt-4 mb-4">
            <div className="card-body">
            <h5 className="card-title">Modifica Dati Personali</h5>
            {errore && <div className="alert alert-danger">{errore}</div>}
            {successo && <div className="alert alert-success">{successo}</div>}

            {/* Form per la modifica del profilo */}
            {cliente ? (
              <form className="mt-3" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Nome</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="nome" 
                    value={cliente.nome} 
                    onChange={handleChange} 
                    required />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Cognome</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="cognome" 
                    value={cliente.cognome} 
                    onChange={handleChange} 
                    required />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Telefono</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    name="telefono" 
                    value={cliente.telefono} 
                    onChange={handleChange} 
                    required />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Indirizzo</label>
                  <div className="row mt-2">
                    <div className="col-md-6 mr-2">
                      <label className="form-label fw-bold">Via</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="indirizzoVia" 
                        value={indirizzoVia} 
                        onChange={handleChange} 
                        required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Cap</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="indirizzoCap" 
                        maxLength="5"
                        pattern='[0-9]{5}'
                        title='Deve essere un numero di 5 cifre'
                        value={indirizzoCap} 
                        onChange={handleChange} 
                        required />
                    </div>
                  </div>
                  <div className="row mt-2">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Comune</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="indirizzoComune" 
                        value={indirizzoComune} 
                        onChange={handleChange} 
                        required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Provincia</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="indirizzoProvincia" 
                        maxLength="2"
                        pattern='[A-Z]{2}'
                        title='Deve essere una lettera di 2 lettere maiuscole'
                        value={indirizzoProvincia} 
                        onChange={handleChange} 
                        required />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Sesso</label>
                  <select 
                    className="form-select" 
                    name="sesso" 
                    value={cliente.sesso} 
                    onChange={handleChange} 
                    required>
                    <option value="M">Maschio</option>
                    <option value="F">Femmina</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Data di nascita</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    name="dataNascita" 
                    value={cliente.dataNascita.split('T')[0]} 
                    onChange={handleChange} 
                    required />
                </div>

                {/* Bottoni per la modifica del profilo e l'annullamento */}
                <button type="submit" className="btn btn-success mt-3 mb-3">Salva modifiche</button>
                <button type="button" className="btn btn-danger mt-3 mb-3 ms-2" onClick={() => navigate('/cliente/profilo')}>Annulla</button>
              </form>
            ) : (
              <p>Caricamento dati...</p>
            )}
            </div>
          </div>
      </div>
    </>
  );
};

export default ModificaProfiloCliente;
