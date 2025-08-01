import db from '../models/index.js';
import { Op } from 'sequelize';
import moment from 'moment';
import Decimal from 'decimal.js';
import bcrypt from 'bcrypt';

//Recupero dei modelli
const { Cliente, Conto, Transazione } = db;

//Controller per il recupero del saldo
export const getSaldoCliente = async (req, res) => {
  try {
    // Recupero dell'ID del cliente
    const idCliente = req.user.id;

    // Verifica se il conto esiste
    const conto = await Conto.findOne({ where: { clienteId: idCliente } });
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Restituzione del saldo
    res.status(200).json({ 
      id: conto.id,
      saldo: new Decimal(conto.saldo).toFixed(2).toString().replace('.', ','),
    });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero saldo', error: err.message });
  }
};

//Controller per il recupero dell'andamento del saldo in un periodo
export const getAndamentoSaldo = async (req, res) => {
  try {
    // Recupero dell'ID del cliente
    const idCliente = req.user.id;
    // Recupero del periodo selezionato
    const periodo = req.query.periodo || '1m';

    // Verifica se il conto esiste
    const conto = await Conto.findOne({ where: { clienteId: idCliente } });
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Calcolo della data di inizio e fine del periodo selezionato
    const oggi = moment();
    let inizio;

    switch (periodo) {
      case '1m': inizio = oggi.clone().subtract(1, 'month'); break;
      case '3m': inizio = oggi.clone().subtract(3, 'month'); break;
      case '6m': inizio = oggi.clone().subtract(6, 'month'); break;
      case '1a': inizio = oggi.clone().subtract(1, 'year'); break;
      case '7g':
      default: inizio = oggi.clone().subtract(7, 'days'); break;
    }

    const dataInizio = inizio.clone().startOf('day');
    const dataFine = oggi.clone().endOf('day');

    // Recupero delle transazioni precedenti al periodo selezionato
    const transazioniPrecedenti = await Transazione.findAll({
      where: {
        contoId: conto.id,
        data: { [Op.lt]: dataInizio.toDate() }
      }
    });

    // Calcolo del saldo prima dell'intervallo
    let saldo = new Decimal(0);
    for (const t of transazioniPrecedenti) {
      if (t.tipo === 'versamento' || t.tipo === 'bonifico in entrata'){
        saldo = saldo.plus(new Decimal(t.importo));
      } else {
        saldo = saldo.minus(new Decimal(t.importo));
      }
    }

    // Recupero delle transazioni nel periodo selezionato
    const transazioni = await Transazione.findAll({
      where: {
        contoId: conto.id,
        data: { [Op.gte]: dataInizio.toDate() }
      },
      order: [['data', 'ASC']]
    });

    // Creazione di un oggetto per memorizzare il saldo per ogni giorno
    const saldoPerGiorno = {};

    // Iterazione sui giorni del periodo selezionato
    for (
      let giorno = dataInizio.clone();
      giorno.isSameOrBefore(dataFine, 'day');
      giorno.add(1, 'day')
    ) {
      const giornoString = giorno.format('DD/MM/YYYY');
      
      // Filtro delle transazioni per il giorno corrente
      const transazioniDelGiorno = transazioni.filter(t =>
        moment(t.data).format('DD/MM/YYYY') === giornoString
      );

      // Aggiornamento del saldo per il giorno corrente
      for (const t of transazioniDelGiorno) {
        if (t.tipo === 'versamento' || t.tipo === 'bonifico in entrata'){
          saldo = saldo.plus(new Decimal(t.importo));
        } else {
          saldo = saldo.minus(new Decimal(t.importo));
        }
      }

      // Memorizzazione del saldo per il giorno corrente
      saldoPerGiorno[giornoString] = saldo.toFixed(2);
    }

    // Creazione dell'array con data e saldo per ogni giorno
    const risultati = Object.entries(saldoPerGiorno).map(([data, saldo]) => ({ data, saldo }));
    // Restituzione dell'array
    res.status(200).json(risultati);

  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero andamento', error: err.message });
  }
};

//Controller per il recupero del totale entrate e uscite in un periodo
export const getTotaleEntrateUscite = async (req, res) => {
  try {
    // Recupero dell'ID del cliente
    const idCliente = req.user.id;
    // Recupero del periodo selezionato
    const periodo = req.query.periodo || '1m';

    // Verifica se il conto esiste
    const conto = await Conto.findOne({ where: { clienteId: idCliente } });
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Calcolo della data di inizio e fine del periodo selezionato
    const oggi = moment();
    let inizio;

    switch (periodo) {
      case '1m': inizio = oggi.clone().subtract(1, 'month'); break;
      case '3m': inizio = oggi.clone().subtract(3, 'month'); break;
      case '6m': inizio = oggi.clone().subtract(6, 'month'); break;
      case '1a': inizio = oggi.clone().subtract(1, 'year'); break;
      case '7g':
      default: inizio = oggi.clone().subtract(7, 'days'); break;
    }

    const dataInizio = inizio.clone().startOf('day');
    const dataFine = oggi.clone().endOf('day');

    // Recupero delle transazioni nel periodo selezionato
    const transazioni = await Transazione.findAll({
      where: {
        contoId: conto.id,
        data: { [Op.gte]: dataInizio.toDate(), [Op.lte]: dataFine.toDate() }
      }
    });

    // Filteraggio delle transazioni per tipo
    const entrate = transazioni.filter(t => t.tipo === 'versamento' || t.tipo === 'bonifico in entrata');
    const uscite = transazioni.filter(t => t.tipo === 'prelievo' || t.tipo === 'pagamento elettronico' || t.tipo === 'bonifico in uscita');

    // Calcolo del totale entrate e uscite
    const totaleEntrate = entrate.reduce((acc, t) => acc.plus(new Decimal(t.importo)), new Decimal(0));
    const totaleUscite = uscite.reduce((acc, t) => acc.plus(new Decimal(t.importo)), new Decimal(0));

    // Restituzione delle risposte
    res.status(200).json({
      totaleEntrate: totaleEntrate.toFixed(2).toString(),
      totaleUscite: totaleUscite.toFixed(2).toString()
    });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel calcolo totale entrate e uscite', error: err.message });
  }
};

//Controller per la creazione di una transazione
export const aggiungiTransazione = async (req, res) => {
  try {
    // Recupero dell'ID del cliente
    const idCliente = req.user.id;
    // Recupero dei dati della transazione
    const { tipo, importo, causale, mittente, destinatario } = req.body;

    // Verifica se il conto esiste
    const conto = await Conto.findOne({ where: { clienteId: idCliente } });
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Initializzazione dell'importo e saldo attuale 
    const importoDec = new Decimal(importo);
    const saldoAttuale = new Decimal(conto.saldo);

    // Calcolo del nuovo saldo
    const uscita = ['prelievo', 'pagamento elettronico', 'bonifico in uscita'].includes(tipo);
    const nuovoSaldo = uscita
      ? saldoAttuale.minus(importoDec)
      : saldoAttuale.plus(importoDec);

    // Controllo del saldo sufficiente
    if (uscita && nuovoSaldo.isNegative())
      return res.status(400).json({ message: 'Saldo insufficiente' });

    // Creazione della transazione
    await Transazione.create({
      contoId: conto.id,
      tipo,
      importo: importoDec.toString(),
      causale,
      data: new Date(),
      mittente: tipo === 'bonifico in entrata' ? mittente : null,
      destinatario: ['pagamento elettronico', 'bonifico in uscita'].includes ? destinatario : null,
    });

    // Aggiornamento del saldo
    conto.saldo = nuovoSaldo.toString();
    await conto.save();

    // Restituzione della risposta con il saldo aggiornato
    res.status(201).json({ message: 'Transazione registrata', saldo: nuovoSaldo.toFixed(2) });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nella transazione', error: err.message });
  }
};

//Controller per il recupero dello storico delle transazioni
export const getStoricoTransazioni = async (req, res) => {
  try {
    // Recupero dell'ID del cliente
    const idCliente = req.user.id;
    // Verifica se il conto esiste
    const conto = await Conto.findOne({ where: { clienteId: idCliente } });
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Recupero delle transazioni in ordine cronologico decrescente
    const transazioni = await Transazione.findAll({
      where: { contoId: conto.id },
      order: [['data', 'DESC']],
    });

    // Formattazione delle transazioni
    const formattate = transazioni.map((t) => ({
      id: t.id,
      tipo: t.tipo.toUpperCase(),
      importo: t.tipo === 'versamento' || t.tipo === 'bonifico in entrata' ? new Decimal(t.importo).toFixed(2) : new Decimal(t.importo).negated().toFixed(2),
      causale: t.causale,
      data: t.data,
      mittente: t.mittente,
      destinatario: t.destinatario,
    }));

    // Restituzione delle transazioni
    res.status(200).json(formattate);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero transazioni', error: err.message });
  }
};

//Controller per il recupero delle informazioni del profilo
export const getProfilo = async (req, res) => {
  try {
    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });
    // Restituzione delle informazioni del cliente
    res.status(200).json(cliente);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero profilo', error: err.message });
  }
};

//Controller per l'aggiornamento delle informazioni del profilo
export const aggiornaProfilo = async (req, res) => {
  try {
    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.user.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });

    // Inizializzazione dei dati da aggiornare
    const datiDaAggiornare = { ...req.body };
    delete datiDaAggiornare.id;

    // Aggiornamento del cliente
    await cliente.update(datiDaAggiornare);

    // Restituzione della risposta di successo con le informazioni del cliente
    res.status(200).json({ message: 'Profilo aggiornato', cliente });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nell\'aggiornamento del profilo', error: err.message });
  }
}

//Controller per la modifica della password
export const modificaPassword = async (req, res) => {
  try {
    // Recupero del vecchia password e della nuova password
    const { vecchiaPassword, nuovaPassword } = req.body;

    // Verifica se il vecchia password e la nuova password sono presenti
    if (!vecchiaPassword || !nuovaPassword) return res.status(400).json({ message: 'Inserire vecchia password e nuova password' });

    // Verifica se le due password sono uguali
    if (vecchiaPassword === nuovaPassword) return res.status(400).json({ message: 'Vecchia password e nuova password devono essere differenti' });

    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.user.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });

    // Verifica se la vecchia password è corretta
    const valid = await bcrypt.compare(vecchiaPassword, cliente.password);
    if (!valid) return res.status(401).json({ message: 'Vecchia password non corretta' });

    // Aggiornamento della password del cliente con la nuova password hashata
    const hashedPassword = await bcrypt.hash(nuovaPassword, 10);
    await cliente.update({ password: hashedPassword });

    // Restituzione della risposta di successo
    res.status(200).json({ message: 'Password aggiornata con successo' });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nell\'aggiornamento della password', error: err.message });
  }
}