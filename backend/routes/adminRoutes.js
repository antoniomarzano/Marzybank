import express from 'express';
import {
  getMetriche,
  getClienti,
  getClientebyId,
  getConti,
  getTransazioni,
  getTransazionibyId,
  createCliente,
  updateCliente, 
  deleteCliente,
  createTransazione,
  updateTransazione
} from '../controllers/adminController.js';
import { verifyToken, isAdmin } from '../middlewares/authMiddleware.js';
import { 
  validateRegister,
  validateTransazioneAdmin,
  validateModificaTransazione,
  validateModificaCliente
} from '../middlewares/validator.js';

//Creazione del router per la gestione delle rotte
const router = express.Router();

//Rotta GET per la restituzione delle metriche
router.get('/metriche', verifyToken, isAdmin, getMetriche);

//Rotta GET per la restituzione dei clienti
router.get('/clienti', verifyToken, isAdmin, getClienti);

//Rotta GET per la restituzione di un singolo cliente tramite id
router.get('/clienti/:id', verifyToken, isAdmin, getClientebyId);

//Rotta GET per la restituzione dei conti
router.get('/conti', verifyToken, isAdmin, getConti);

//Rotta GET per la restituzione delle transazioni
router.get('/transazioni', verifyToken, isAdmin, getTransazioni);

//Rotta GET per la restituzione di una singola transazione tramite id
router.get('/transazioni/:id', verifyToken, isAdmin, getTransazionibyId);

//Rotta POST per la creazione di un nuovo cliente e conto associato
router.post('/clienti', verifyToken, isAdmin, validateRegister, (req, res) => {
  createCliente(req, res);
});

//Rotta PUT per la modifica di un cliente
router.put('/clienti/:id', verifyToken , isAdmin, validateModificaCliente, (req, res) => {
  updateCliente(req, res);
});

//Rotta DELETE per la cancellazione di un cliente
router.delete('/clienti/:id', verifyToken, isAdmin, deleteCliente);

//Rotta POST per la creazione di una nuova transazione
router.post('/transazioni', verifyToken, isAdmin, validateTransazioneAdmin, (req, res) => {
  createTransazione(req, res);
});

//Rotta PUT per la modifica di una transazione
router.put('/transazioni/:id', verifyToken, isAdmin, validateModificaTransazione, (req, res) => {
  updateTransazione(req, res);
});

export default router;
