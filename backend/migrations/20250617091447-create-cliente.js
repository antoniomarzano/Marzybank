export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('Clientes', {
    id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
    nome: { type: Sequelize.STRING, allowNull: false },
    cognome: { type: Sequelize.STRING, allowNull: false },
    dataNascita: { type: Sequelize.DATEONLY, allowNull: false },
    sesso: {
      type: Sequelize.ENUM('M', 'F'),
      allowNull: false
    },
    indirizzo: { type: Sequelize.STRING, allowNull: false },
    telefono: { type: Sequelize.STRING, allowNull: false },
    email: { type: Sequelize.STRING, unique: true, allowNull: false },
    password: { type: Sequelize.STRING, allowNull: false },
    createdAt: { allowNull: false, type: Sequelize.DATE },
    updatedAt: { allowNull: false, type: Sequelize.DATE }
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('Clientes');
  await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Clientes_sesso";');
}
