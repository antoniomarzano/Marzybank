import { useEffect, useState } from 'react'
import { getToken } from '../../services/authService';
import axios from 'axios';
import NavbarAdmin from '../../components/NavbarAdmin';
import { useNavigate } from 'react-router-dom';

// Componente per la dashboard dell'admin
const DashboardAdmin = () => {
    // Stato per le metriche
    const [metriche, setMetriche] = useState([]);
    // Stato per l'errore
    const [errore, setErrore] = useState('');
    // Hook per la navigazione
    const navigate = useNavigate();
    // Headers per l'autenticazione
    const headers = {
        'Authorization': `Bearer ${getToken()}`
    }

    useEffect(() => {
        document.title = 'Dashboard Admin - MarzyBank';
        document.body.style.backgroundColor = '#e4f08b';

        // Funzione per il caricamento delle metriche
        const fetchMetriche = async () => {
            try {
                // Recupero dei dati dal backend
                const res = await axios.get('http://localhost:3001/api/admin/metriche', { headers });
                setMetriche(res.data);
            } catch (err) {
                // Gestione degli errori
                setErrore( err.response?.data?.message || 'Errore nel caricamento delle metriche');
            }
        };
        // Chiamata alla funzione
        fetchMetriche();
    }, []);

    return (
        <div>
            {/* Barra di navigazione per l'admin */}
            <NavbarAdmin />
            {/* Contenuto della dashboard */}
            <div className="container mt-4">
                <h1 className="text-center fw-bold mb-4">Panoramica Banca</h1>
                {errore && <div className="alert alert-danger">{errore}</div>}
                {/* Card per le metriche */}
                <div className="row mt-5 mb-5">
                    <div className="col-md-4 mb-3">
                        <div className="card text-white bg-primary h-100 text-center btn" onClick={() => navigate('/admin/clienti')}>
                            <div className="card-body">
                                <h5 className="card-title">Clienti Registrati</h5>
                                <p className="card-text fw-bold fs-1">{metriche.numeroClienti}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card text-white bg-success h-100 text-center btn" onClick={() => navigate('/admin/conti')}>
                            <div className="card-body">
                                <h5 className="card-title">Conti Correnti</h5>
                                <p className="card-text fw-bold fs-1">{metriche.numeroConti}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card text-white bg-warning h-100 text-center btn" onClick={() => navigate('/admin/transazioni')}>
                            <div className="card-body">
                                <h5 className="card-title">Transazioni Totali</h5>
                                <p className="card-text fw-bold fs-1">{metriche.numeroTransazioni}</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Bottone per aggiungere un nuovo cliente e una nuova transazione */}
                <div className="row mt-5">
                    <div className="col-md-6 mb-3">
                        <button className="btn btn-primary w-100" onClick={() => navigate('/admin/clienti/nuovo')}>Aggiungi Nuovo Cliente</button>
                    </div>
                    <div className="col-md-6 mb-3">
                        <button className="btn btn-warning w-100" onClick={() => navigate('/admin/transazioni/nuova')}>Aggiungi Nuova Transazione</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardAdmin