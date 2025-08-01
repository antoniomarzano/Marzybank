// models/cliente.js
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Cliente extends Model {
    static associate(models) {
      Cliente.hasOne(models.Conto, { foreignKey: 'clienteId' });
    }
  }

  Cliente.init({
    nome: { 
      type: DataTypes.STRING, 
      allowNull: false
    },
    cognome: { 
      type: DataTypes.STRING, 
      allowNull: false
    },
    dataNascita: { 
      type: DataTypes.DATEONLY, 
      allowNull: false
    },
    sesso: {
      type: DataTypes.ENUM('M', 'F'),
      allowNull: false
    },
    indirizzo: { 
      type: DataTypes.STRING, 
      allowNull: false
    },
    telefono: { 
      type: DataTypes.STRING, 
      allowNull: false
    },
    email: { 
      type: DataTypes.STRING, 
      allowNull: false, 
      unique: true
    },
    password: { 
      type: DataTypes.STRING, 
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Cliente'
  });

  return Cliente;
};
