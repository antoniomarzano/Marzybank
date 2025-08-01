// models/admin.js
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Admin extends Model {}

  Admin.init({
    username: { 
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
    modelName: 'Admin'
  });

  return Admin;
};
