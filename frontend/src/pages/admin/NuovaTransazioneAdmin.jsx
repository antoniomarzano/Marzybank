import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getToken } from '../../services/authService';
import NavbarAdmin from '../../components/NavbarAdmin';

// Componente per la creazione di una nuova transazione per l'admin
const NuovaTransazioneAdmin = () => {
  // Stato per i conti
  const [conti, setConti] = useState([]);
  // Stato per i dati della nuova transazione
  const [formData, setFormData] = useState({
    contoId: '', 
    tipo: 'versamento',
    importo: '',
    causale: '',
    mittente: null,
    destinatario: null
  });
  // Stato per il messaggio di errore e di successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');

  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  }

  // Hook per la navigazione
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Nuova Transazione - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';

    // Funzione per il caricamento dei conti
    const fetchConti = async () => {
      try {
        // Recupero dei dati dal backend
        const res = await axios.get('http://localhost:3001/api/admin/conti', { headers });
        setConti(res.data);
      } catch {
        // Gestione degli errori
        setErrore('Impossibile recuperare i conti');
      }
    };
    // Chiamata alla funzione
    fetchConti();
  }, []);

  // Funzione per la gestione degli input
  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

  };
  
  // Funzione per la gestione della creazione della transazione
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Invio dei dati al backend
      await axios.post('http://localhost:3001/api/admin/transazioni', formData, { headers });
      setSuccesso('Transazione creata con successo');
      setTimeout(() => navigate('/admin/transazioni'), 1000);
    } catch (err) {
      // Gestione degli errori
      setErrore('Errore durante la creazione');
    }
  };

  return (
    <>
    {/* Navbar per l'admin */}
      <NavbarAdmin />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Aggiungi Nuova Transazione</h1>
        {/* Form per la creazione della transazione */}
        <div className="card shadow text-center mt-4 mb-4" style={{ maxWidth: '600px', margin: '0 auto', borderRadius : '25px'  }}>
          <div className="card-body">
            <h5 className="card-title">Inserisci i dati della transazione</h5>

            {errore && <div className="alert alert-danger">{errore}</div>}
            {successo && <div className="alert alert-success">{successo}</div>}

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="mb-3">
                <label className='form-label fw-bold'>Conto</label>
                <select name="contoId" className="form-select" value={formData.contoId} onChange={handleChange} required>
                  <option value="">-- Seleziona Conto --</option>
                  {conti.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.id} - {c.cliente.nome} {c.cliente.cognome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className='form-label fw-bold'>Tipo</label>
                <select name="tipo" className="form-select" value={formData.tipo} onChange={handleChange} required>
                  <option value="versamento">Versamento</option>
                  <option value="prelievo">Prelievo</option>
                  <option value="pagamento elettronico">Pagamento elettronico</option>
                  <option value="bonifico in entrata">Bonifico in entrata</option>
                  <option value="bonifico in uscita">Bonifico in uscita</option>
                </select>
              </div>
              <div className="mb-3">
                <label className='form-label fw-bold'>Importo</label>
                <input 
                  type="number" 
                  min="0" 
                  step="0.01" 
                  placeholder='0.00'
                  name="importo" 
                  className="form-control" 
                  title='Inserisci un importo maggiore di 0' 
                  value={formData.importo} 
                  onChange={handleChange} 
                  required />
              </div>
              <div className="mb-3">
                <label className='form-label fw-bold'>Causale</label>
                <input 
                  type="text"
                  name="causale" 
                  pattern='[a-zA-Z0-9\s]{2,}'
                  title='Inserisci almeno 2 caratteri'
                  className="form-control" 
                  value={formData.causale} 
                  onChange={handleChange} 
                  required/>
              </div>
              {formData.tipo === 'bonifico in entrata' && (
              <div className="mb-3">
                <label className='form-label fw-bold'>Mittente</label>
                <input 
                  type="text"
                  name="mittente"
                  pattern='[a-zA-Z0-9\s]{2,}'
                  title='Inserisci almeno 2 caratteri' 
                  className="form-control" 
                  value={formData.mittente || ''} 
                  onChange={handleChange} 
                  required />
              </div>    
              )}
              {(formData.tipo === 'bonifico in uscita' || formData.tipo === 'pagamento elettronico' ) && (
              <div className="mb-3">
                <label className='form-label fw-bold'>Destinatario</label>
                <input 
                  type="text"
                  name="destinatario" 
                  pattern='[a-zA-Z0-9\s]{2,}'
                  title='Inserisci almeno 2 caratteri'
                  className="form-control" 
                  value={formData.destinatario || ''} 
                  onChange={handleChange} 
                  required />
              </div>    
              )}
              {/* Bottone per la creazione della transazione e l'annullamento */}
              <button type="submit" className="btn btn-success">Crea Transazione</button>
              <button type="button" className="btn btn-danger ms-2" onClick={() => navigate('/admin/transazioni')}>Annulla</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default NuovaTransazioneAdmin;
