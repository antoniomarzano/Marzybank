import express from 'express';
import { registerCliente, loginCliente, loginAdmin } from '../controllers/authController.js';
import { validateRegister, validateLoginCliente, validateLoginAdmin } from '../middlewares/validator.js';

//Creazione del router per la gestione delle rotte
const router = express.Router();

//Rotta POST per la registrazione di un nuovo cliente e la creazione di un conto
router.post('/register', validateRegister, (req, res) => { 
    registerCliente(req, res); 
});

//Rotta POST per il login di un cliente
router.post('/login', validateLoginCliente, (req, res) => {
    loginCliente(req, res);
});

//Rotta POST per il login di un admin
router.post('/admin/login', validateLoginAdmin, (req, res) => {
    loginAdmin(req, res);
});

export default router;