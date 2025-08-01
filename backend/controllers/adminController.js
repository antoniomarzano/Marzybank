import db from '../models/index.js';
import Decimal from 'decimal.js';
import bycrypt from 'bcrypt';

//Recupero dei modelli
const { Cliente, Conto, Transazione } = db;

//Controller per il recupero delle metriche
export const getMetriche = async (req, res) => {
  try {
    // Recupero del numero di clienti, conti e transazioni
    const numeroClienti = await Cliente.count();
    const numeroConti = await Conto.count();
    const numeroTransazioni = await Transazione.count();

    // Restituzione delle metriche
    res.status(200).json({ numeroClienti, numeroConti, numeroTransazioni });
  } catch (err) {
    // Gestione degli errori
    console.error('Errore nel recupero delle metriche:', err);
    res.status(500).json({ message: 'Errore nel recupero delle metriche' });
  }
};

//Controller per il recupero dei clienti
export const getClienti = async (req, res) => {
  try {
    // Recupero dei clienti
    const clienti = await Cliente.findAll({ order: [['id', 'ASC']] });
    // Restituzione dei clienti
    res.status(200).json(clienti);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero dei clienti', error: err.message });
  }
};

//Controller per il recupero dei conti
export const getConti = async (req, res) => {
  try {
    // Recupero dei conti e informazioni dei clienti
    const conti = await Conto.findAll({
      include: [{ model: Cliente, attributes: ['nome', 'cognome', 'email'] }],
      order: [['id', 'ASC']]
    });

    // Formattazione dei conti
    const contiFormattati = conti.map(conto => ({
      id: conto.id,
      saldo: new Decimal(conto.saldo).toFixed(2).toString().replace('.', ','),
      dataCreazione: conto.dataCreazione,
      cliente: conto.Cliente
    }));

    // Restituzione dei conti
    res.status(200).json(contiFormattati);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero dei conti', error: err.message });
  }
};

//Controller per il recupero delle transazioni
export const getTransazioni = async (req, res) => {
  try {
    // Recupero delle transazioni e informazioni dei conti e clienti
    const transazioni = await Transazione.findAll({
      include: [{
        model: Conto,
        include: [{ model: Cliente, attributes: ['id', 'nome', 'cognome', 'email'] }]
      }],
      order: [['data', 'DESC']]
    });

    // Formattazione delle transazioni
    const format = transazioni.map(t => ({
      id: t.id,
      tipo: t.tipo.toUpperCase(),
      importo: t.tipo === 'versamento' || t.tipo === 'bonifico in entrata' ? new Decimal(t.importo).toFixed(2) : new Decimal(t.importo).negated().toFixed(2),
      causale: t.causale,
      data: t.data,
      mittente: t.mittente,
      destinatario: t.destinatario,
      conto: {
        id: t.Conto.id,
        cliente: t.Conto.Cliente
      }
    }));

    // Restituzione delle transazioni
    res.status(200).json(format);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero delle transazioni', error: err.message });
  }
};

//Controller per il recupero di un cliente tramite ID
export const getClientebyId = async (req, res) => {
  try {
    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });
    // Restituzione delle informazioni del cliente
    res.status(200).json(cliente);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero del cliente', error: err.message });
  }
}

//Controller per il recupero di una transazione tramite ID
export const getTransazionibyId = async (req, res) => {
  try {
    // Verifica se la transazione esiste
    const transazione = await Transazione.findByPk(req.params.id);
    if (!transazione) return res.status(404).json({ message: 'Transazione non trovata' });
    // Restituzione delle informazioni della transazione
    res.status(200).json(transazione);
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore nel recupero della transazione', error: err.message });
  }
}

//Controller per la creazione di un nuovo cliente e il relativo conto
export const createCliente = async (req, res) => {
  try {
    // Estrazione dei dati dal corpo della richiesta
    const {
      nome, cognome, dataNascita, sesso,
      indirizzo, telefono, email, password
    } = req.body;

    // Verifica se l'email è già registrata
    const esiste = await Cliente.findOne({ where: { email } });
    if (esiste) return res.status(400).json({ message: 'Email già registrata' });

    // Hash della password
    const hashedPassword = await bycrypt.hash(password, 10);

    // Creazione del nuovo cliente
    const cliente = await Cliente.create({
      nome, cognome, dataNascita, sesso,
      indirizzo, telefono, email, password: hashedPassword
    });

    // Creazione del conto per il nuovo cliente
    await Conto.create({
      clienteId: cliente.id,
      saldo: '0.00',
      dataCreazione: new Date()
    });

    // Restituzione della risposta con il nuovo cliente
    res.status(201).json({ message: 'Cliente creato con conto associato', cliente });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore creazione cliente', error: err.message });
  }
};

//Controller per l'aggiornamento di un cliente
export const updateCliente = async (req, res) => {
  try {
    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });

    // Aggiornamento del cliente
    await cliente.update(req.body);
    // Restituzione della risposta con il cliente aggiornato
    res.status(200).json({ message: 'Cliente aggiornato', cliente });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore aggiornamento cliente', error: err.message });
  }
};

//Controller per la cancellazione di un cliente
export const deleteCliente = async (req, res) => {
  try {
    // Verifica se il cliente esiste
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });

    // Elimina conto e transazioni collegate
    const conto = await Conto.findOne({ where: { clienteId: cliente.id } });
    if (conto) {
      await Transazione.destroy({ where: { contoId: conto.id } });
      await conto.destroy();
    }

    // Elimina il cliente
    await cliente.destroy();

    // Restituzione della risposta 
    res.status(200).json({ message: 'Cliente e conto associato eliminati' });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore eliminazione cliente', error: err.message });
  }
};

//Controller per la creazione di una nuova transazione
export const createTransazione = async (req, res) => {
  try {
    // Estrazione dei dati dal corpo della richiesta
    const { contoId, tipo, importo, causale, mittente, destinatario } = req.body;

    // Verifica se il conto esiste
    const conto = await Conto.findByPk(contoId);
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Inizializzazione dell'importo e del saldo attuale
    const importoDec = new Decimal(importo);
    const saldoAttuale = new Decimal(conto.saldo);

    // Calcolo del saldo aggiornato
    const uscita = ['prelievo', 'pagamento elettronico', 'bonifico in uscita'].includes(tipo);
    const nuovoSaldo = uscita
      ? saldoAttuale.minus(importoDec)
      : saldoAttuale.plus(importoDec);

    // Controllo del saldo sufficiente
    if (uscita && nuovoSaldo.isNegative())
      return res.status(400).json({ message: 'Saldo insufficiente' });

    // Creazione della transazione
    const transazione = await Transazione.create({
      contoId,
      tipo,
      importo: importoDec.toString(),
      causale,
      data: new Date(),
      mittente: tipo === 'bonifico in entrata' ? mittente : null,
      destinatario: ['pagamento elettronico', 'bonifico in uscita'].includes ? destinatario : null
    });

    // Aggiornamento del saldo
    conto.saldo = nuovoSaldo.toString();
    await conto.save();

    // Restituzione della risposta con la transazione
    res.status(201).json({ message: 'Transazione creata', transazione });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore creazione transazione', error: err.message });
  }
};

//Controller per l'aggiornamento di una transazione
export const updateTransazione = async (req, res) => {
  try {
    // Verifica se la transazione esiste
    const transazione = await Transazione.findByPk(req.params.id);
    if (!transazione) return res.status(404).json({ message: 'Transazione non trovata' });

    // Verifica se il conto esiste
    const conto = await Conto.findByPk(transazione.contoId);
    if (!conto) return res.status(404).json({ message: 'Conto non trovato' });

    // Inizializzazione dell'importo vecchio e del nuovo e del saldo attuale
    const importoVecchio = new Decimal(transazione.importo);
    const saldoAttuale = new Decimal(conto.saldo);
    const importoNuovo = new Decimal(req.body.importo);

    // Controllo del saldo sufficiente
    if (transazione.tipo === 'prelievo' || transazione.tipo === 'bonifico in uscita' || transazione.tipo === 'pagamento elettronico') {
      const nuovoSaldo = saldoAttuale.minus(importoNuovo).plus(importoVecchio);
      if (nuovoSaldo.isNegative())
        return res.status(400).json({ message: 'Saldo insufficiente' });
    }

    // Aggiornamento della transazione
    await transazione.update(req.body);

    // Aggiornamento del saldo
    if (transazione.tipo === 'prelievo' || transazione.tipo === 'bonifico in uscita' || transazione.tipo === 'pagamento elettronico') {
      conto.saldo = saldoAttuale.minus(importoNuovo).plus(importoVecchio).toString();
    } else {
      conto.saldo = saldoAttuale.plus(importoNuovo).minus(importoVecchio).toString();
    }

    // Salvataggio del conto
    await conto.save();

    // Restituzione della risposta con la transazione
    res.status(200).json({ message: 'Transazione aggiornata', transazione });
  } catch (err) {
    // Gestione degli errori
    res.status(500).json({ message: 'Errore aggiornamento transazione', error: err.message });
  }
};

