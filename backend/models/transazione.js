// models/transazione.js
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Transazione extends Model {
    static associate(models) {
      Transazione.belongsTo(models.Conto, { foreignKey: 'contoId' });
    }
  }

  Transazione.init({
    contoId: { 
      type: DataTypes.INTEGER, 
      allowNull: false 
    },
    tipo: {
      type: DataTypes.ENUM(
        'versamento',
        'prelievo',
        'pagamento elettronico',
        'bonifico in entrata',
        'bonifico in uscita'
      ),
      allowNull: false
    },
    importo: { 
      type: DataTypes.DECIMAL(10, 2), 
      allowNull: false
    },
    causale: { 
      type: DataTypes.STRING 
    },
    data: { 
      type: DataTypes.DATE, 
      allowNull: false
    },
    mittente: { 
      type: DataTypes.STRING 
    },
    destinatario: { 
      type: DataTypes.STRING 
    }
  }, {
    sequelize,
    modelName: 'Transazione'
  });

  return Transazione;
};
