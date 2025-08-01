import { useEffect, useState } from 'react';
import axios from 'axios';
import NavbarAdmin from '../../components/NavbarAdmin';
import { useNavigate, useParams } from 'react-router-dom';
import { getToken } from '../../services/authService';

// Componente per la modifica di un cliente da parte dell'admin
const ModificaClienteAdmin = () => {
  // Ottiene l'id del cliente da modificare dal URL
  const { id } = useParams();
  // Hook per la navigazione
  const navigate = useNavigate();
  // Stato per il cliente
  const [cliente, setCliente] = useState(null);
  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');

  // Stato per l'indirizzo
  const [indirizzoVia, setIndirizzoVia] = useState('');
  const [indirizzoCap, setIndirizzoCap] = useState('');
  const [indirizzoComune, setIndirizzoComune] = useState('');
  const [indirizzoProvincia, setIndirizzoProvincia] = useState('');

  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };


  useEffect(() => {
    document.title = 'Modifica Cliente - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';

    // Funzione per il caricamento del cliente
    const fetchCliente = async () => {
      try {
        // Recupero dei dati dal backend
        const res = await axios.get(`http://localhost:3001/api/admin/clienti/${id}`, { headers });
        setCliente(res.data);
      } catch {
        // Gestione degli errori
        setErrore('Impossibile recuperare il cliente');
      }
    };
    // Chiamata alla funzione
    fetchCliente();
  }, [id]);

  useEffect (() => {
    // Funzione per il parsing dell'indirizzo
    if (cliente) {
      const { indirizzo } = cliente;
      const [via, cap, comune, provincia] = indirizzo.split(', ');
      setIndirizzoVia(via);
      setIndirizzoCap(cap);
      setIndirizzoComune(comune);
      setIndirizzoProvincia(provincia);
    }
  }, [cliente]);

  // Controllo dei cambiamenti del form dei campi indirizzo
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
    } else {
      setCliente({ ...cliente, [name]: value });
    }
  };
  
  // Funzione per la modifica del cliente
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Parsing dell'indirizzo
    const indirizzo = `${indirizzoVia}, ${indirizzoCap}, ${indirizzoComune}, ${indirizzoProvincia}`;
    const dati = { ...cliente, indirizzo: indirizzo };
    try {
      // Invio dei dati al backend per la modifica
      await axios.put(`http://localhost:3001/api/admin/clienti/${id}`, dati, { headers });
      setSuccesso('Profilo cliente aggiornato');
      setTimeout(() => navigate('/admin/clienti'), 1000);
    } catch {
      // Gestione degli errori
      setErrore('Errore durante l’aggiornamento');
    }
  };

  return (
    <>
    {/* Navbar per l'admin */}
      <NavbarAdmin />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Modifica Cliente</h1>
        <div className='card shadow text-center mt-4 mb-4'>
            <div className="card-body">
              <h5 className="card-title fw-bold">Modifica Dati Cliente</h5>
                {errore && <div className="alert alert-danger">{errore}</div>}
                {successo && <div className="alert alert-success">{successo}</div>}

                {/* Form per la modifica del cliente */}

                {cliente ? (
                <form onSubmit={handleSubmit} className='mt-4'>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>ID cliente</label>
                    <input 
                      className="form-control" 
                      value={cliente.id} disabled />
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Nome</label>
                    <input 
                      name="nome" 
                      className="form-control" 
                      value={cliente.nome} 
                      onChange={handleChange} 
                      required />
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Cognome</label>
                    <input 
                      name="cognome" 
                      className="form-control" 
                      value={cliente.cognome} 
                      onChange={handleChange} 
                      required />
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Telefono</label>
                    <input 
                      name="telefono"
                      type="tel" 
                      className="form-control"
                      pattern='^[0-9]{10}$' 
                      title="Inserisci un numero di telefono valido (10 cifre)"
                      value={cliente.telefono}
                      onChange={handleChange}
                      required />
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Indirizzo</label>
                    <div className="row mt-2">
                        <div className="col-md-6">
                        <label className='form-label fw-bold'>Via</label> 
                        <input 
                          name="indirizzoVia"
                          type="text" 
                          className="form-control" 
                          value={indirizzoVia} 
                          onChange={handleChange} 
                          required />
                        </div>
                        <div className="col-md-6">
                        <label className='form-label fw-bold'>Cap</label>
                        <input
                          name="indirizzoCap" 
                          type="text" 
                          className="form-control" 
                          maxLength="5"
                          pattern='^[0-9]{5}$' 
                          title="Inserisci un CAP valido (5 cifre)"
                          value={indirizzoCap} onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-6">
                        <label className='form-label fw-bold'>Comune</label>
                        <input 
                         name="indirizzoComune" 
                         type="text" 
                         className="form-control"
                         value={indirizzoComune} 
                         onChange={handleChange} 
                         required />
                        </div>
                        <div className="col-md-6">
                        <label className='form-label fw-bold'>Provincia</label>
                        <input 
                          name="indirizzoProvincia" 
                          type="text" 
                          className="form-control"
                          maxLength="2"
                          pattern='^[A-Z]{2}$'
                          title="Inserisci una provincia valida (2 lettere)" 
                          value={indirizzoProvincia.toUpperCase()} 
                          onChange={handleChange} 
                          required />
                        </div>
                    </div>
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Data di nascita</label>
                    <input 
                      name="dataNascita" 
                      type="date" 
                      className="form-control"
                      value={cliente.dataNascita.split('T')[0]} 
                      onChange={handleChange} 
                      required />
                    </div>
                    <div className="mb-3">
                    <label className='form-label fw-bold'>Sesso</label>
                    <select 
                      name="sesso" 
                      className="form-select" 
                      value={cliente.sesso} 
                      onChange={handleChange} 
                      required>
                        <option value="M">Maschio</option>
                        <option value="F">Femmina</option>
                    </select>
                    </div>
                    
                    {/* Bottoni di conferma e annulla */}
                    <button type="submit" className="btn btn-success">Salva modifiche</button>
                    <button type="button" className="btn btn-danger ms-2" onClick={() => navigate('/admin/clienti')}>
                    Annulla
                    </button>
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

export default ModificaClienteAdmin;
