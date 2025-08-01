import { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken } from '../../services/authService';
import NavbarAdmin from '../../components/NavbarAdmin';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

// Componente per la gestione dei clienti dell'admin
const ClientiAdmin = () => {
  // Stato per la lista dei clienti
  const [clienti, setClienti] = useState([]);
  // Stato per il filtro dei clienti
  const [filtro, setFiltro] = useState('');
  const [filtroId, setFiltroId] = useState('');
  // Stato per la pagina corrente
  const [paginaCorrente, setPaginaCorrente] = useState(1);
  const clientiPerPage = 10;
  // Stato per l'errore
  const [errore, setErrore] = useState('');

  // Hook per la navigazione
  const navigate = useNavigate();

  // Oggetto headers per l'autenticazione
  const headers = {
    Authorization: `Bearer ${getToken()}`,
  };

  useEffect(() => {
    document.title = 'Gestione Clienti - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';

    fetchClienti();
  }, []);

  // Funzione per il caricamento dei clienti
  const fetchClienti = async () => {
    try {
      // Recupero dei dati dal backend
      const res = await axios.get('http://localhost:3001/api/admin/clienti', { headers });
      setClienti(res.data);
    } catch (err) {
      // Gestione degli errori
      setErrore('Errore nel caricamento dei clienti');
    }
  };

  // Funzione per l'eliminazione di un cliente
  const handleElimina = async (id) => {
    // Conferma dell'eliminazione
    if (!window.confirm('Sei sicuro di voler eliminare questo cliente?')) return;
    try {
      // Eliminazione del cliente
      const res = await axios.delete(`http://localhost:3001/api/admin/clienti/${id}`, { headers });
      if (res.status === 200) {
        fetchClienti();
      } else {
        // Gestione degli errori
        setErrore('Errore nell\'eliminazione del cliente');
      }
    } catch (err) {
      // Gestione degli errori
      setErrore('Errore nell\'eliminazione del cliente');
    }
  };

  // Funzione per il filtraggio dei clienti
  const handleFiltro = (e) => {
    setFiltro(e.target.value);
  };

  // Funzione per il filtraggio dei clienti per ID
  const handleFiltroId = (e) => {
    setFiltroId(e.target.value);
  };

  // Calcolo dei clienti filtrati
  const clientiFiltrati = clienti.filter((cliente) => {
    const filtroValido = filtro === '' || (
    cliente.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    cliente.cognome.toLowerCase().includes(filtro.toLowerCase()) ||
    cliente.email.toLowerCase().includes(filtro.toLowerCase())
  );
  const filtroIdValido = filtroId === '' || cliente.id === parseInt(filtroId);
  return filtroValido && filtroIdValido;
  });

  // Paginazione
  const indexOfLastCliente = paginaCorrente * clientiPerPage;
  const indexOfFirstCliente = indexOfLastCliente - clientiPerPage;
  const currentClienti = clientiFiltrati.slice(indexOfFirstCliente, indexOfLastCliente);

  // Funzione per la paginazione
  const paginate = (pageNumber) => {
    setPaginaCorrente(pageNumber);
  };

  return (
    // Pagina per la gestione dei clienti
    <div>
      {/* Barra di navigazione */}
      <NavbarAdmin />
      
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Gestione Clienti</h1>

        {errore && <div className="alert alert-danger">{errore}</div>}

        {/* Filtri */}
        <div className="row">
            <div className="col-md-4 mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Cerca per ID"
                value={filtroId}
                onChange={handleFiltroId}
            />
            </div>
            <div className="col-md-4 mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Cerca per nome, cognome o email"
                value={filtro}
                onChange={handleFiltro}
            />
            </div>
            <div className="col-md-4 mb-3 text-end">
            <button className="btn btn-success" onClick={() => navigate('/admin/clienti/nuovo')}>
                Nuovo Cliente
            </button>
            </div>
        </div>

        {/* Paginazione */}

         <div className="row">
            <div className="col-md-12">
                <ul className="pagination">
                    {Array.from({ length: Math.ceil(clientiFiltrati.length / clientiPerPage) }, (_, index) => (
                        <li key={index} className={paginaCorrente === index + 1 ? 'page-item active' : 'page-item'}>
                            <button className="page-link" onClick={() => paginate(index + 1)}>
                                {index + 1}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Tabella dei clienti */}

        <div className='card p-3 shadow mb-4' style={{ width: '100%', overflowY: 'auto', borderRadius: '25px'}}>
            <div className='card-body'>
              <h5 className="card-title">Elenco Clienti</h5>
                <table className="table table-striped mt-3">
                <thead className="table-light">
                    <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Cognome</th>
                    <th>Data di Nascita</th>
                    <th>Sesso</th>
                    <th>Indirizzo</th>
                    <th>Email</th>
                    <th>Telefono</th>
                    <th>Azioni</th>
                    </tr>
                </thead>
                <tbody>
                    {currentClienti.map(cliente => (
                    <tr key={cliente.id}>
                        <td>{cliente.id}</td>
                        <td>{cliente.nome}</td>
                        <td>{cliente.cognome}</td>
                        <td>{moment(cliente.dataNascita).format('DD/MM/YYYY')}</td>
                        <td>{cliente.sesso}</td>
                        <td>{cliente.indirizzo}</td>
                        <td>{cliente.email}</td>
                        <td>{cliente.telefono}</td>
                        <td>
                        {/* Bottoni per modificare e eliminare il cliente */}
                        <button className="btn btn-sm btn-warning mb-2" onClick={() => navigate(`/admin/clienti/${cliente.id}/modifica`)}>
                            Modifica
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleElimina(cliente.id)}>
                            Elimina
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ClientiAdmin;
