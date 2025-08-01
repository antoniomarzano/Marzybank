import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getToken } from '../../services/authService';
import NavbarAdmin from '../../components/NavbarAdmin';

// Componente per la modifica di una transazione da parte dell'admin
const ModificaTransazioneAdmin = () => {
  // Recupera l'ID della transazione da modificare dalla URL
  const { id } = useParams();
  // Hook per la navigazione
  const navigate = useNavigate();
  // Stato per la transazione
  const [transazione, setTransazione] = useState(null);
  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');

  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.title = 'Modifica Transazione - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';

    // Funzione per il caricamento della transazione
    const fetchTransazione = async () => {
      try {
        // Recupero dei dati dal backend
        const res = await axios.get(`http://localhost:3001/api/admin/transazioni/${id}`, { headers });
        setTransazione(res.data);
      } catch {
        // Gestione degli errori
        setErrore('Impossibile recuperare la transazione');
      }
    };
    // Chiamata alla funzione
    fetchTransazione();
  }, [id]);
    

  // Funzione per il caricamento della transazione
  const handleChange = e => {
    setTransazione({ ...transazione, [e.target.name]: e.target.value });
  };

  // Funzione per la modifica della transazione
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Invio dei dati al backend per la modifica di una transazione
      await axios.put(`http://localhost:3001/api/admin/transazioni/${id}`, transazione, { headers });
      setSuccesso('Transazione aggiornata');
      setTimeout(() => navigate('/admin/transazioni'), 1000);
    } catch {
      // Gestione degli errori
      setErrore('Errore durante la modifica della transazione');
    }
  };

  return (
    <>
    {/* Navbar dell'admin*/}
      <NavbarAdmin />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Modifica Transazione</h1>
        <div className="card shadow text-center mt-4 mb-4">
            <div className="card-body">
              <h5 className="card-title">Modifica Dati Transazione</h5>

                {errore && <div className="alert alert-danger">{errore}</div>}
                {successo && <div className="alert alert-success">{successo}</div>}

                {/* Form per la modifica della transazione */}

                {transazione ? (
                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="mb-3">
                    <label>ID Transazione</label>
                    <input
                      name="id" 
                      className="form-control" 
                      value={transazione.id} 
                      disabled />
                    </div>
                    <div className="mb-3">
                    <label>ID Conto</label>
                    <input 
                      name="contoId" 
                      className="form-control" 
                      value={transazione.contoId} 
                      disabled />
                    </div>
                    <div className="mb-3">
                    <label>Tipo</label>
                    <input 
                      name="tipo" 
                      className="form-control" 
                      value={(transazione.tipo).toUpperCase()} 
                      disabled />
                    </div>
                    <div className="mb-3">
                    <label>Importo</label>
                    <input 
                      type="number" 
                      min="0" 
                      step="0.01" 
                      name="importo" 
                      className="form-control" 
                      placeholder="0.00"
                      title='Importo non può essere negativo'
                      value={transazione.importo} 
                      onChange={handleChange} 
                      required />
                    </div>
                    <div className="mb-3">
                    <label>Causale</label>
                    <input 
                      type="text"
                      name="causale" 
                      pattern='[a-zA-Z0-9\s]{2,}'
                      title='Causale non può essere vuota e deve contenere almeno 2 caratteri'
                      className="form-control" 
                      value={transazione.causale} 
                      onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                    <label>Data</label>
                    <input 
                      type="date" 
                      name="data" 
                      className="form-control" 
                      value={transazione.data?.split('T')[0]} 
                      disabled />
                    </div>
                    {transazione.tipo === 'bonifico in entrata' && (
                      <div className="mb-3">
                      <label>Mittente</label>
                      <input 
                        type="text"
                        name="mittente" 
                        pattern='[a-zA-Z0-9\s]{2,}'
                        title='Mittente deve contenere almeno 2 caratteri'
                        className="form-control" 
                        value={transazione.mittente || ''} 
                        onChange={handleChange} />
                      </div>  
                    )}
                    {(transazione.tipo === 'bonifico in uscita' || transazione.tipo === 'pagamento elettronico') && (
                      <div className="mb-3">
                      <label>Destinatario</label>
                      <input 
                        type="text"
                        name="destinatario" 
                        pattern='[a-zA-Z0-9\s]{2,}'
                        title='Destinatario deve contenere almeno 2 caratteri'
                        className="form-control" 
                        value={transazione.destinatario || ''} 
                        onChange={handleChange} />
                      </div>
                    )}  
                    
                    {/* Bottoni per la modifica e l'annullamento */}                
                    <button className="btn btn-success" type="submit">Salva modifiche</button>
                    <button className="btn btn-danger ms-2" onClick={() => navigate('/admin/transazioni')} type="button">
                    Annulla
                    </button>
                </form>
                ) : (
                <p>Caricamento...</p>
                )}
            </div>
        </div>
      </div>
    </>
  );
};

export default ModificaTransazioneAdmin;
