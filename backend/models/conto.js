// models/conto.js
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Conto extends Model {
    static associate(models) {
      Conto.belongsTo(models.Cliente, { foreignKey: 'clienteId' });
      Conto.hasMany(models.Transazione, { foreignKey: 'contoId' });
    }
  }

  Conto.init({
    clienteId: { 
      type: DataTypes.INTEGER, 
      allowNull: false
    },
    saldo: { 
      type: DataTypes.DECIMAL(10, 2), 
      allowNull: false, 
      defaultValue: 0,
    },
    dataCreazione: { 
      type: DataTypes.DATE, 
      allowNull: false, 
      defaultValue: DataTypes.NOW 
    }
  }, {
    sequelize,
    modelName: 'Conto'
  });

  return Conto;
};
