import { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken } from '../services/authService';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

// Componente Grafico Andamento Saldo
const GraficoSaldo = () => {
  // Stato per i dati del grafico
  const [dati, setDati] = useState([]);

  // Stato per il periodo selezionato
  const [periodo, setPeriodo] = useState('7g');

  //headers per l'autenticazione
  const headers = {
    'Authorization': `Bearer ${getToken()}`
  };

  // Opzioni per il periodo
  const opzioniPeriodo = [
    { label: 'Ultimi 7 giorni', value: '7g' },
    { label: 'Ultimo mese', value: '1m' },
    { label: 'Ultimi 3 mesi', value: '3m' },
    { label: 'Ultimi 6 mesi', value: '6m' },
    { label: 'Ultimo anno', value: '1a' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Recupero dei dati dal backend
        const res = await axios.get(`http://localhost:3001/api/client/graficosaldo?periodo=${periodo}`, { headers });
        setDati(res.data);
      } catch (err) {
        // Gestione degli errori
        console.error('Errore nel recupero del grafico saldo');
      }
    };

    // Chiamata alla funzione fetchData
    fetchData();
  }, [periodo]);

  return (
    // Renderizzazione del grafico
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h1 className="fw-bold">Andamento Saldo</h1>
        <select className="form-select w-auto" value={periodo} onChange={(e) => setPeriodo(e.target.value)}>
          {opzioniPeriodo.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {dati.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={dati} style={{ backgroundColor: 'white' }}>
            <Area type="monotone" dataKey="saldo" stroke="#2f4eb5" fill="#08278c" strokeWidth={3} dot={false} />
            <XAxis dataKey="data" />
            <YAxis domain={[0, 'auto']} />
            <Tooltip />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <p>Nessun dato disponibile per il periodo selezionato.</p>
      )}
    </div>
  );
};

export default GraficoSaldo;
