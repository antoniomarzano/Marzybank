import { Sequelize, DataTypes } from 'sequelize';
import dbConfig from '../config/config.js';

import ClienteModel  from './cliente.js';
import AdminModel from './admin.js';
import ContoModel from './conto.js';
import TransazioneModel from './transazione.js';

// Configurazione del database
const sequelize = new Sequelize(
  dbConfig.development.database,
  dbConfig.development.username,
  dbConfig.development.password, {
    host: dbConfig.development.host,
    dialect:'postgres',
});

// Inizializzazione dei modelli
const Cliente = ClienteModel(sequelize, DataTypes);
const Admin = AdminModel(sequelize, DataTypes);
const Conto = ContoModel(sequelize, DataTypes);
const Transazione = TransazioneModel(sequelize, DataTypes);

// Definizione oggetto db
const db = {
  sequelize,
  Sequelize,
  Cliente,
  Admin,
  Conto,
  Transazione
}

// Esegui le associazioni
Object.values(db).forEach(model => {
  if (model.associate) {
    model.associate(db);
  }
});

export default db;
