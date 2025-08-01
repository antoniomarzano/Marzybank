import { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken } from '../services/authService';
import Decimal from 'decimal.js';
import { BarChart, Bar, XAxis, YAxis, Legend, Cell, Tooltip, ResponsiveContainer } from 'recharts';

// Componente Grafico Entrate/Uscite
const GraficoEntrateUscite = () => {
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
        const res = await axios.get(`http://localhost:3001/api/client/graficototale?periodo=${periodo}`, { headers });

        // Formattazione dei dati
        const entrate = new Decimal(res.data.totaleEntrate).toNumber();
        const uscite = new Decimal(res.data.totaleUscite).toNumber();

        // Aggiornamento dello stato
        setDati ([
          { tipo: 'Entrate', value: entrate },
          { tipo: 'Uscite', value: uscite }
        ])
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
        <h1 className="fw-bold">Entrate/Uscite</h1>
        <select className="form-select w-auto" value={periodo} onChange={(e) => setPeriodo(e.target.value)}>
          {opzioniPeriodo.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dati} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="tipo" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" name="Totale" fill="#08278c" barSize={150}>
                {dati.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.tipo === 'Entrate' ? '#08af08d4' : '#ff0000b2'} />
                ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default GraficoEntrateUscite;