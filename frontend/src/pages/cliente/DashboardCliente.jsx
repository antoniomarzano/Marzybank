import { useEffect, useState } from 'react';
import axios from 'axios';
import NavbarCliente from '../../components/NavbarCliente';
import GraficoSaldo from '../../components/GraficoSaldo';
import GraficoEntrateUscite from '../../components/GraficoEntrateUscite';
import { getToken } from '../../services/authService';
import Decimal from 'decimal.js';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

// Componente Dashboard Cliente
const DashboardCliente = () => {
    // Stato del nome del cliente
    const [nomeCliente, setNomeCliente] = useState('');
    // Stato del saldo del cliente
    const [numConto, setNumConto] = useState('');
    const [saldo, setSaldo] = useState(null);
    // Stato delle transazioni
    const [transazioni, setTransazioni] = useState([]);
    // Stato per il messaggio di errore
    const [errore, setErrore] = useState('');
    // Hook per la navigazione
    const navigate = useNavigate();
    // Headers per l'autenticazione
    const headers = {
         'Authorization': `Bearer ${getToken()}` 
    };

    useEffect(() => {
        document.title = 'Dashboard Cliente - MarzyBank';
        document.body.style.backgroundColor = '#add8e6';

        // Funzione per il caricamento del saldo
        const fetchSaldo = async () => {
            try {
              // Recupero del saldo dal backend
              const response = await axios.get('http://localhost:3001/api/client/saldo', { headers });
              setSaldo(response.data.saldo);
              setNumConto(response.data.id);
            } catch (err) {
              // Gestione degli errori
              setErrore(err.response?.data?.message || 'Errore durante il recupero del saldo');
            }
          };
        
        // Funzione per il caricamento del nome
        const fetchNome = async () => {
            try {
              // Recupero del nome dal backend
              const response = await axios.get('http://localhost:3001/api/client/profilo', { headers });
              setNomeCliente(response.data.nome);
            } catch (err) {
              // Gestione degli errori
              setErrore(err.response?.data?.message || 'Errore durante il recupero del nome');
            }
          };

        // Funzione per il caricamento delle transazioni
        const fetchTransazioni = async () => {
            try {
              // Recupero delle transazioni dal backend
              const response = await axios.get('http://localhost:3001/api/client/transazioni', { headers });
              setTransazioni(response.data);
            } catch (err) {
              // Gestione degli errori
              setErrore(err.response?.data?.message || 'Errore durante il recupero delle transazioni');
            }
        };
 
        // Chiamate alle funzioni
        fetchNome();
        fetchSaldo();
        fetchTransazioni();
    }, []);

    return (
        <div>
          {/* Navbar del cliente */}
            <NavbarCliente />
            {/* Contenuto della dashboard */}
            <div className="container mt-4">
              {/* Messaggio di benvenuto */}
                <div className="container d-flex justify-content-center align-items-center">
                <h1 className="mb-4 fw-bold">Benvenuto/a {nomeCliente ? nomeCliente : ''}</h1>
                </div>

                {errore && <div className="alert alert-danger">{errore}</div>}

                {/* Card del saldo */}
                <div className='card p-3 shadow mb-4' style={{ width: '100%', borderRadius: '25px'}}>
                    <div className='card-body'>
                        <h5 className='card-title'>Saldo Attuale
                             <span> - N°Conto: {numConto}</span>
                        </h5>
                        <h3 className='display-4 text-success fw-bold text-end'>{saldo!==null ? `€ ${saldo}` : 'Caricamento...' }</h3>
                    </div>
                </div>

                {/* Grafico dell'andamento del saldo */}
                <div className='"card p-3 bg-light shadow mb-4 mx-auto' style={{ width: '100%', borderRadius: '25px'}}>
                    <div className='card-body'>
                      <GraficoSaldo />
                    </div>
                </div>

                {/* Grafico delle entrate e uscite */}
                <div className='"card p-3 bg-light shadow mb-4 mx-auto' style={{ width: '100%', borderRadius: '25px'}}>
                    <div className='card-body'>
                      <GraficoEntrateUscite />
                    </div>
                </div>

                {/* Tabella delle ultime transazioni */}
                <div className='card p-3 shadow mb-4 mx-auto' style={{ width: '100%', overflowY: 'auto', borderRadius: '25px'}}>
                    <div className='card-body'>
                        <h5 className='card-title'>Ultime Transazioni</h5>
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
                                {transazioni.slice(0,5).map((transazione) => (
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
                        {/* Bottone per visualizzare tutte le transazioni */}
                        <button className="btn btn-success" onClick={() => {navigate('/cliente/transazioni')}}>Visualizza tutte le transazioni</button>
                    </div>
                </div>

            </div>    
        </div>
    );
};

export default DashboardCliente;