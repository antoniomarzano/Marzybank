import { useState, useEffect } from "react";
import axios from "axios";
import NavbarAdmin from "../../components/NavbarAdmin";
import { getToken } from "../../services/authService";
import moment from "moment";
import Decimal from "decimal.js";
import { useNavigate } from "react-router-dom";

// Componente per visualizzare le transazioni da parte dell'admin
const TransazioniAdmin = () => {
    // Stato per gestire le transazioni
    const [transazioni, setTransazioni] = useState([]);
    // Stato per gestire le opzioni di filtro per il tipo
    const [tipoTransazione, setTipoTransazione] = useState("");
    // Stato per la gestione della paginazione
    const [paginaCorrente, setPaginaCorrente] = useState(1);
    const [transazioniPerPage, setTransazioniPerPage] = useState(10);
    // Stato per gestire le opzioni di filtro per la data
    const [dataInizio, setDataInizio] = useState("");
    const [dataFine, setDataFine] = useState("");
    // Stato per gestire le opzioni di filtro per l'id conto 
    const [contoId, setContoId] = useState("");
    // Stato per il messaggio di errore
    const [errore, setErrore] = useState("");
    // Hook per la navigazione
    const navigate = useNavigate();
    // Headers per l'autenticazione
    const headers = {
        'Authorization': `Bearer ${getToken()}` 
    };

    useEffect(() => {
        document.title = 'Transazioni Admin - MarzyBank';
        document.body.style.backgroundColor = '#e4f08b';
        // Funzione per il caricamento delle transazioni
        fetchTransazioni();
    }, [paginaCorrente, transazioniPerPage]);

    const fetchTransazioni = async () => {
        try {
            // Recupero dei dati dal backend
            const response = await axios.get('http://localhost:3001/api/admin/transazioni', { headers });
            setTransazioni(response.data);
        } catch (err) {
            // Gestione degli errori
            setErrore(err.response?.data?.message || 'Errore durante il recupero delle transazioni');
        };
    };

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

    const handleContoIdChange = (e) => {
        setContoId(e.target.value);
    };

    // Filtraggio delle transazioni in base ai criteri selezionati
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
    }).filter((transazione) => {
        if (contoId === '') {
            return true;
        }
        return contoId === '' || transazione.conto.id === parseInt(contoId);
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
        <>
        {/*Navbar Admin*/}
            <NavbarAdmin />
            {/*Contenuto della pagina*/}
            <div className="container mt-4">
                <h1 className="text-center fw-bold mb-4">Gestione Transazioni</h1>
                {/*Filtri per la ricerca*/}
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
                        <div className='row mt-4'>    
                            <div className="col-md-12">
                                <label className="form-label fw-bold">Conto:</label>
                                <input type="text" value={contoId} onChange={handleContoIdChange} className="form-control" placeholder='Conto' />  
                            </div> 
                        </div>
                    </div>
                </div>

                {/*Paginazione*/}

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

                {/*Tabella delle transazioni*/}

                <div className='card p-3 shadow bg-light mb-4 mt-4' style={{width: '100%', overflow: 'auto', borderRadius: '25px'}}>
                    <div className='card-body'>

                        {errore && <div className="alert alert-danger">{errore}</div>}

                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Tipo</th>
                                    <th scope="col">Data</th>
                                    <th scope="col">Causale</th>
                                    <th scope="col">Mittente</th>
                                    <th scope="col">Destinatario</th>
                                    <th scope="col">Importo</th>
                                    <th scope="col">ID Conto</th>
                                    <th scope="col">ID Cliente</th>
                                    <th scope="col">Azioni</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentTransazioni.map((transazione) => (
                                    <tr key={transazione.id}>
                                        <td>{transazione.id}</td>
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
                                        <td>{transazione.conto.id}</td>
                                        <td>{transazione.conto.cliente.id}</td>
                                        <td>
                                            {/* Bottone per la modifica della transazione */}
                                            <button className="btn btn-warning mb-2" onClick={() => navigate(`/admin/transazioni/${transazione.id}/modifica`)}>
                                                Modifica
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {/* Bottone per la creazione di una nuova transazione */}
                         <button className="btn btn-success" onClick={() => navigate('/admin/transazioni/nuova')}>
                             Nuova transazione
                         </button>   
                    </div>
                    
                </div>
            </div>
        </>
    );
};

export default TransazioniAdmin;