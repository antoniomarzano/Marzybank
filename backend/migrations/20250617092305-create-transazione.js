export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('Transaziones', {
    id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
    contoId: {
      type: Sequelize.INTEGER,
      references: { model: 'Contos', key: 'id' },
      onDelete: 'CASCADE'
    },
    tipo: {
      type: Sequelize.ENUM(
        'versamento',
        'prelievo',
        'pagamento elettronico',
        'bonifico in entrata',
        'bonifico in uscita'
      ),
      allowNull: false
    },
    importo: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
    descrizione: { type: Sequelize.STRING },
    data: { type: Sequelize.DATE, allowNull: false },
    mittente: { type: Sequelize.STRING },
    destinatario: { type: Sequelize.STRING },
    createdAt: { allowNull: false, type: Sequelize.DATE },
    updatedAt: { allowNull: false, type: Sequelize.DATE }
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('Transaziones');
  await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Transaziones_tipo";');
}
