export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('Contos', {
    id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
    clienteId: {
      type: Sequelize.INTEGER,
      references: { model: 'Clientes', key: 'id' },
      onDelete: 'CASCADE'
    },
    saldo: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    },
    dataCreazione: { type: Sequelize.DATE, allowNull: false },
    createdAt: { allowNull: false, type: Sequelize.DATE },
    updatedAt: { allowNull: false, type: Sequelize.DATE }
  });

  await queryInterface.sequelize.query(
    'ALTER SEQUENCE "Contos_id_seq" RESTART WITH 1000001;'
  );
}

export async function down(queryInterface) {
  await queryInterface.dropTable('Contos');
}
