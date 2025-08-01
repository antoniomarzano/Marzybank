import {useState, useEffect } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import { getToken } from '../../services/authService';
import Decimal from 'decimal.js';
import moment from 'moment';

// Componente per visualizzare le transazioni
const ElencoTransazioni = () => {
    // Stato per gestire le transazioni
    const [transazioni, setTransazioni] = useState([]);
    // Stato per gestire le opzioni di filtro per il tipo
    const [tipoTransazione, setTipoTransazione] = useState('');
    // Stato per la gestione della paginazione
    const [paginaCorrente, setPaginaCorrente] = useState(1);
    const [transazioniPerPage, setTransazioniPerPage] = useState(10);
    // Stato per gestire le opzioni di filtro per la data
    const [dataInizio, setDataInizio] = useState('');
    const [dataFine, setDataFine] = useState('');
    // Stato per il messaggio di errore
    const [errore, setErrore] = useState('');
    // Headers per l'autenticazione
    const headers = {
        'Authorization': `Bearer ${getToken()}` 
    };

    useEffect(() => {
        document.title = 'Elenco Transazioni - MarzyBank';
        document.body.style.backgroundColor = '#add8e6';
    
        // Funzione per il caricamento delle transazioni
        const fetchTransazioni = async () => {
          try {
            // Recupero delle transazioni dal backend
            const response = await axios.get('http://localhost:3001/api/client/transazioni', { headers });
            setTransazioni(response.data);
          } catch (err) {
            // Gestione degli errori
            setErrore(err.response?.data?.message || 'Errore durante il recupero delle transazioni');
          };
        };
    
        // Chiamata alla funzione per il caricamento delle transazioni
        fetchTransazioni();
      }, [paginaCorrente, transazioniPerPage]);

    // Funzioni per la gestione delle opzioni di filtro
    const handleTipoTransazioneChange = (e) => {
        setTipoTransazione(e.target.value);
    };

    const handleDataInizioChange = (e) => {
        setDataInizio(e.target.value);
    };

    const handleDataFineChange = (e) => {
        setDataFine(e.target.value);
    };

    // Filtro delle transazioni
    const filteredTransazioni = transazioni.filter((transazione) => {
        if (tipoTransazione === '') {
            return true;
        }
        return tipoTransazione === '' || transazione.tipo === tipoTransazione;
    }).filter((transazione) => {
        if (dataInizio === '' && dataFine === '') {
            return true;
        }
        const dataTransazione = moment(transazione.data);
        const dataInizioFilter = moment(dataInizio).startOf('day');
        const dataFineFilter = moment(dataFine).endOf('day');
        return (
            (dataInizio === '' || dataTransazione.isSameOrAfter(dataInizioFilter)) &&
            (dataFine === '' || dataTransazione.isSameOrBefore(dataFineFilter))
        );
    });

    // Paginazione
    const indexOfLastTransazione = paginaCorrente * transazioniPerPage;
    const indexOfFirstTransazione = indexOfLastTransazione - transazioniPerPage;
    const currentTransazioni = filteredTransazioni.slice(indexOfFirstTransazione, indexOfLastTransazione);
    // Funzione per la paginazione
    const paginate = (pageNumber) => {
        setPaginaCorrente(pageNumber);
    };

    return (
        <div>
            {/* Navbar Cliente */}
            <NavbarCliente />
            {/* Contenuto della pagina */}
            <div className="container mt-4">
                <h1 className="text-center mb-4 fw-bold">Elenco Transazioni Conto</h1>

                {/* Opzioni di filtro */}
                <div className="row mb-4">
                    <div className="col-md-6 offset-md-3">
                        <div className='row'>
                            <div className="col-md-12">
                                <label className="form-label fw-bold">Tipo transazione:</label>
                                <select value={tipoTransazione} onChange={handleTipoTransazioneChange} className="form-select">
                                    <option value="">-- TUTTI I TIPI --</option>
                                    <option value="VERSAMENTO">VERSAMENTO</option>
                                    <option value="PRELIEVO">PRELIEVO</option>
                                    <option value="PAGAMENTO ELETTRONICO">PAGAMENTO ELETTRONICO</option>
                                    <option value="BONIFICO IN ENTRATA">BONIFICO IN ENTRATA</option>
                                    <option value="BONIFICO IN USCITA">BONIFICO IN USCITA</option>
                                </select>
                            </div>
                        </div>
                        <div className='row mt-4'>    
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Da:</label>
                                <input type="date" value={dataInizio} onChange={handleDataInizioChange} className="form-control" placeholder='Data inizio'/>
                            </div>
                            <div className="col-md-6">    
                                <label className="form-label fw-bold">Fino:</label>
                                <input type="date" value={dataFine} onChange={handleDataFineChange} className="form-control" placeholder='Data fine' />
                            </div>     
                        </div>      
                    </div>
                </div>

                {/* Paginazione */}
                <div className="row">
                    <div className="col-md-12">
                        <ul className="pagination">
                            {Array.from({ length: Math.ceil(filteredTransazioni.length / transazioniPerPage) }, (_, index) => (
                                <li key={index} className={paginaCorrente === index + 1 ? 'page-item active' : 'page-item'}>
                                    <button className="page-link" onClick={() => paginate(index + 1)}>
                                        {index + 1}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Tabella delle transazioni */}
                <div className='card p-3 shadow bg-light mb-4 mx-auto' style={{ width: '100%', overflowY: 'auto', borderRadius: '25px'}}>
                    <div className='card-body'>
                    <h5 className="card-title fw-bold">Transazioni</h5>

                        {errore && <div className="alert alert-danger">{errore}</div>}

                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th scope="col">Tipo</th>
                                    <th scope="col">Data</th>
                                    <th scope="col">Causale</th>
                                    <th scope="col">Mittente</th>
                                    <th scope="col">Destinatario</th>
                                    <th scope="col">Importo</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentTransazioni.map((transazione) => (
                                    <tr key={transazione.id}>
                                        <td>{transazione.tipo}</td>
                                        <td>{moment(transazione.data).format('DD/MM/YYYY HH:mm')}</td>
                                        <td>{transazione.causale}</td>
                                        <td>{transazione.mittente}</td>
                                        <td>{transazione.destinatario}</td>
                                        <td>
                                            <span className={new Decimal(transazione.importo).greaterThan(0) ? 'text-success' : 'text-danger'}>
                                                <b>{transazione.importo} €</b>
                                            </span>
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

export default ElencoTransazioni; 
