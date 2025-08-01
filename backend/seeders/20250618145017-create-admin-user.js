import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();
export async function up(queryInterface, Sequelize) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error('ADMIN_USERNAME o ADMIN_PASSWORD non definiti nel .env');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await queryInterface.bulkInsert('Admins', [
    {
      username,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]);
}

export async function down(queryInterface, Sequelize) {
  const username = process.env.ADMIN_USERNAME;

  await queryInterface.bulkDelete('Admins', { username });
}
