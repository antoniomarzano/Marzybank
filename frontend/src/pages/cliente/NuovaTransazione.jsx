import { useEffect, useState } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import { getToken } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

// Componente per la creazione di una nuova transazione
const NuovaTransazione = () => {
  // Stato per i dati della nuova transazione
  const [formData, setformData] = useState({
      contoId: '',
      tipo: '',
      importo: '',
      causale: '',
      mittente: null,
      destinatario: null 
    });
  // Stato per l'errore e il successo
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');
  // Hook per la navigazione
  const navigate = useNavigate();
  // Headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.title = 'Nuova Transazione - MarzyBank';
    document.body.style.backgroundColor = '#add8e6';

    // Funzione per il caricamento del conto
    const fetchConto = async () => {
      try {
        // Recupero del conto dal backend
        const res = await axios.get('http://localhost:3001/api/client/saldo', { headers });
        setformData({ ...formData, contoId: res.data.id });
      } catch {
        // Gestione degli errori
        setErrore('Impossibile recuperare il conto');
      }
    }
    // Chiamata alla funzione
    fetchConto();
  }, []);

  // Funzioni per il cambio di un campo
  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  }

  // Funzione per la registrazione della transazione
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Invio dei dati al backend per la creazione della transazione
      await axios.post('http://localhost:3001/api/client/transazione', formData , {headers});
      setSuccesso('Transazione registrata con successo!');
      setErrore('');
      setTimeout(() => navigate('/cliente/dashboard'), 1000);
    } catch (err) {
      // Gestione degli errori
      setErrore('Errore durante la registrazione della transazione');
      setSuccesso('');
    }
  };

  return (
    <>
    {/* Navbar del cliente */}
      <NavbarCliente />
      {/* Contenuto della pagina */}
      <div className="container mx-auto mt-4">
        <h1 className='text-center fw-bold'>Nuova Transazione</h1>
        {/* Card per la registrazione della transazione */}
        <div className='card shadow text-center mt-4 mb-4'>
          <div className="card-body">
          <h5 className="card-title fw-bold">Inserisci i dati della transazione</h5>
            {errore && <div className="alert alert-danger">{errore}</div>}
            {successo && <div className="alert alert-success">{successo}</div>}

            {/* Form per la registrazione della transazione */}
            <form onSubmit={handleSubmit} className="mt-3">
              <div className="mb-3">
                <label className="form-label fw-bold">Tipo di transazione</label>
                <select
                  name="tipo"
                  className="form-select"
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleziona un tipo di transazione</option>
                  <option value="versamento">Versamento</option>
                  <option value="prelievo">Prelievo</option>
                  <option value="bonifico in entrata">Bonifico in entrata</option>
                  <option value="bonifico in uscita">Bonifico in uscita</option>
                  <option value="pagamento elettronico">Pagamento elettronico</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Importo (€)</label>
                <input
                  name="importo"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="form-control"
                  value={formData.importo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Causale</label>
                <input
                  name="causale"
                  type="text"
                  pattern='[a-zA-Z0-9\s]{2,}'
                  title='Deve contenere almeno 2 caratteri e solo lettere, numeri e spazi'
                  className="form-control"
                  value={formData.causale}
                  onChange={handleChange}
                  required
                />
              </div>

              {formData.tipo === 'bonifico in entrata' && (
                <div className="mb-3">
                  <label className="form-label fw-bold">Mittente</label>
                  <input
                    name="mittente"
                    type="text"
                    pattern='[a-zA-Z0-9\s]{2,}'
                    title='Deve contenere almeno 2 caratteri e solo lettere, numeri e spazi'
                    className="form-control"
                    value={formData.mittente || ''}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {(formData.tipo === 'bonifico in uscita' || formData.tipo === 'pagamento elettronico') && (
                <div className="mb-3">
                  <label className="form-label fw-bold">Destinatario</label>
                  <input
                    name="destinatario"
                    type="text"
                    pattern='[a-zA-Z0-9\s]{2,}'
                    title='Deve contenere almeno 2 caratteri e solo lettere, numeri e spazi'
                    className="form-control"
                    value={formData.destinatario || ''}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {/* Bottone per la registrazione della transazione */}
              <button type="submit" className="btn btn-success">Registra Transazione</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default NuovaTransazione;