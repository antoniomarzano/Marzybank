import express from 'express';
import cors from 'cors';
import db from './models/index.js';  
import dotenv from 'dotenv';
dotenv.config();
import authRoutes from './routes/authRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

//Configurazione
const app = express();
const PORT = process.env.PORT || 3001;

//Middleware
app.use(cors());
app.use(express.json());

//Rotte API
app.use('/api/auth', authRoutes);
app.use('/api/client', clienteRoutes);
app.use('/api/admin', adminRoutes);


//Connessione al database e avvio del server
db.sequelize.authenticate().then(() => {
    console.log('Connessione al database avvenuta con successo');
    app.listen(PORT, () => {
        console.log(`Server in ascolto sulla porta ${PORT}`);
    })
}).catch((error) => {
    console.error('Errore nella connessione al database:', error);
});