
export async function up (queryInterface, Sequelize) {
  await queryInterface.renameColumn('Transaziones', 'descrizione', 'causale');
}

export async function down (queryInterface, Sequelize) {
  await queryInterface.renameColumn('Transaziones', 'causale', 'descrizione');
}
