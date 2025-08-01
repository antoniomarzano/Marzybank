import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../models/index.js';
import dotenv from 'dotenv';
dotenv.config();

//Recupero dei modelli
const { Cliente, Admin, Conto } = db;

//Configurazione della chiave segreta
const SECRET_KEY = process.env.JWT_SECRET;

//Controller per la registrazione di un nuovo cliente
export const registerCliente = async (req, res) => {
  try {
    // Estrazione dei dati dal corpo della richiesta
    const { nome, cognome, dataNascita, sesso, indirizzo, telefono, email, password } = req.body;

    // Verifica se l'email è già registrata
    const esiste = await Cliente.findOne({ where: { email } });
    if (esiste) return res.status(400).json({ message: 'Email già registrata' });

    // Hash della password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Creazione del nuovo cliente
    const nuovoCliente = await Cliente.create({
      nome,
      cognome,
      dataNascita,
      sesso,
      indirizzo,
      telefono,
      email,
      password: hashedPassword,
    });

    // Creazione del conto per il nuovo cliente
    await Conto.create({
      clienteId: nuovoCliente.id,
      saldo: 0.00,
    });

    // Risposta con messaggio di registrazione completata
    res.status(201).json({ message: 'Registrazione completata e conto creato' });
  } catch (err) {
    // Risposta con messaggio di errore
    res.status(500).json({ message: 'Errore nella registrazione', error: err.message });
  }
};

//Controller per il login di un cliente
export const loginCliente = async (req, res) => {
  try {
    // Estrazione dei dati dal corpo della richiesta
    const { email, password } = req.body;

    // Verifica delle credenziali
    const cliente = await Cliente.findOne({ where: { email } });
    if (!cliente) return res.status(404).json({ message: 'Cliente non trovato' });

    const valid = await bcrypt.compare(password, cliente.password);
    if (!valid) return res.status(401).json({ message: 'Credenziali non valide' });

    // Generazione del token
    const token = jwt.sign({ id: cliente.id, role: 'cliente' }, SECRET_KEY, { expiresIn: '1h' });

    // Generazione del token avvenuto con successo
    res.status(200).json({ token , id: cliente.id , role: 'cliente'});
  } catch (err) {
    // Risposta con messaggio di errore
    res.status(500).json({ message: 'Errore nel login', error: err.message });
  }
};

//Controller per il login di un admin
export const loginAdmin = async (req, res) => {
  try {
    // Estrazione dei dati dal corpo della richiesta
    const { username, password } = req.body;

    // Verifica delle credenziali
    const admin = await Admin.findOne({ where: { username } });
    if (!admin) return res.status(404).json({ message: 'Admin non trovato' });

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) return res.status(401).json({ message: 'Credenziali non valide' });

    // Generazione del token
    const token = jwt.sign({ id: admin.id, role: 'admin' }, SECRET_KEY, { expiresIn: '1h' });

    // Generazione del token avvenuto con successo
    res.status(200).json({ token , id: admin.id , role: 'admin'});
  } catch (err) {
    // Risposta con messaggio di errore
    res.status(500).json({ message: 'Errore nel login', error: err.message });
  }
};
