import { useEffect, useState } from 'react';
import axios from 'axios';
import NavbarAdmin from '../../components/NavbarAdmin';
import { getToken } from '../../services/authService';
import moment from 'moment';

// Componente per visualizzare l'elenco dei conti correnti dell'admin
const ContiAdmin = () => {
  // Stato per la lista dei conti
  const [conti, setConti] = useState([]);
  // Stato per l'errore
  const [errore, setErrore] = useState('');
  // Stato per il filtro
  const [filtro, setFiltro] = useState('');
  const [filtroId, setFiltroId] = useState('');
  // Stato per la pagina corrente
  const [paginaCorrente, setPaginaCorrente] = useState(1);
  const contiPerPage = 10;

  // Oggetto headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`,
  };

  useEffect(() => {
    document.title = 'Elenco Conti Correnti - MarzyBank';
    document.body.style.backgroundColor = '#e4f08b';

    // Funzione per il caricamento dei conti
    const fetchConti = async () => {
      try {
        // Recupero dei dati dal backend
        const res = await axios.get('http://localhost:3001/api/admin/conti', { headers });
        setConti(res.data);
      } catch (err) {
        // Gestione degli errori
        console.error(err);
        setErrore('Errore nel caricamento dei conti');
      }
    };

    // Chiamata alla funzione per il caricamento dei conti
    fetchConti();
  }, []);

  // Funzione per il filtraggio dei conti
  const handleFiltro = (e) => {
    setFiltro(e.target.value);
  };

  // Funzione per il filtraggio dei conti per ID
  const handleFiltroId = (e) => {
    setFiltroId(e.target.value);
  };

  // Calcolo dei conti filtrati
  const contiFiltrati = conti.filter((conto) => {
    const filtroValido = filtro === '' || (
    conto.cliente.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    conto.cliente.cognome.toLowerCase().includes(filtro.toLowerCase()) ||
    conto.cliente.email.toLowerCase().includes(filtro.toLowerCase())
  );
  const filtroIdValido = filtroId === '' || conto.id === parseInt(filtroId);
  return filtroValido && filtroIdValido;
  });

  // Paginazione
  const indexOfLastConto = paginaCorrente * contiPerPage;
  const indexOfFirstConto = indexOfLastConto - contiPerPage;
  const currentConti = contiFiltrati.slice(indexOfFirstConto, indexOfLastConto);

  // Funzione per la paginazione
  const paginate = (pageNumber) => {
    setPaginaCorrente(pageNumber);
  };

  return (
    <>
    {/* Barra di navigazione per l'admin */}
      <NavbarAdmin />
      {/* Contenuto della pagina */}
      <div className="container mt-4">
        <h1 className="text-center fw-bold mb-4">Gestione Conti Correnti</h1>
        {errore && <div className="alert alert-danger">{errore}</div>}

      {/* Filtri */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Cerca per ID"
              value={filtroId}
              onChange={handleFiltroId}
            />
          </div>
          <div className="col-md-6 mb-3">
              <input
                  type="text"
                  className="form-control"
                  placeholder="Cerca per nome, cognome o email"
                  value={filtro}
                  onChange={handleFiltro}
              />
          </div>
        </div>

      {/* Paginazione */}

        <div className='col-md-12'>
            <ul className="pagination">
                {Array.from({ length: Math.ceil(contiFiltrati.length / contiPerPage) }, (_, index) => (
                <li key={index} className={paginaCorrente === index + 1 ? 'page-item active' : 'page-item'}>
                    <button className="page-link" onClick={() => paginate(index + 1)}>
                        {index + 1}
                    </button>
                </li>
                ))}
            </ul>
        </div>

      {/* Tabella dei conti correnti */}

        <div className="card p-4 shadow mb-4" style={{width: '100%', overflowY: 'auto', borderRadius: '25px' }}>  
            <div className="card-body"> 
              <h5 className="card-title">Elenco Conti Correnti</h5>
                <table className="table table-striped mt-3">
                <thead className="table-light">
                    <tr>
                    <th scope="col">ID Conto</th>
                    <th scope="col">Saldo (€)</th>
                    <th scope="col">Data Creazione</th>
                    <th scope="col">Nome Cliente</th>
                    <th scope='col'>Cognome Cliente</th>
                    <th scope='col'>Email Cliente</th>
                    </tr>
                </thead>
                <tbody>
                    {currentConti.map((conto) => (
                    <tr key={conto.id}>
                        <td>{conto.id}</td>
                        <td className="fw-bold text-success">{conto.saldo}</td>
                        <td>{moment(conto.dataCreazione).format('DD/MM/YYYY')}</td>
                        <td>{conto.cliente.nome}</td>
                        <td>{conto.cliente.cognome}</td>
                        <td>{conto.cliente.email}</td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>
      </div>
    </>
  );
};

export default ContiAdmin;
