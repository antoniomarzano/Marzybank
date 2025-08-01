import express from 'express';
import {
  getSaldoCliente,
  getAndamentoSaldo,
  getTotaleEntrateUscite,
  aggiungiTransazione,
  getStoricoTransazioni,
  getProfilo,
  aggiornaProfilo,
  modificaPassword
} from '../controllers/clienteController.js';
import { verifyToken, isCliente } from '../middlewares/authMiddleware.js';
import { 
  validateModificaProfilo,
  validateModificaPassword,
  validateTransazioneCliente 
} from '../middlewares/validator.js';

//Creazione del router per la gestione delle rotte
const router = express.Router();

//Rotta GET per la restituzione dello saldo del conto
router.get('/saldo', verifyToken, isCliente, getSaldoCliente);

//Rotta GET per la restituzione dello andamento dello saldo
router.get('/graficosaldo', verifyToken, isCliente, getAndamentoSaldo);

//Rotta GET per la restituzione del totale delle entrate e delle uscite
router.get('/graficototale', verifyToken, isCliente, getTotaleEntrateUscite);

//Rotta GET per la restituzione dello storico delle transazioni
router.get('/transazioni', verifyToken, isCliente, getStoricoTransazioni);

//Rotta POST per la creazione di una nuova transazione
router.post('/transazione', verifyToken, isCliente, validateTransazioneCliente, (req, res) => {
  aggiungiTransazione(req, res);
}); 

//Rotta GET per la restituzione delle informazioni del profilo
router.get('/profilo', verifyToken, isCliente, getProfilo);

//Rotta PUT per la modifica del profilo
router.put('/profilo', verifyToken, isCliente, validateModificaProfilo, (req, res) => {
  aggiornaProfilo(req, res);
});

//Rotta PUT per la modifica della password
router.put('/profilo/password', verifyToken, isCliente, validateModificaPassword, (req, res) => {
  modificaPassword(req, res);
});

export default router;
