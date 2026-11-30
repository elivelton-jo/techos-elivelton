require('dotenv').config();
const mysql = require('mysql2/promise');
async function main() {
  const db = await mysql.createConnection({ host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'root', password: process.env.DB_PASS || '', database: process.env.DB_NAME || 'techos_db' });
  try {
    await db.execute('SET FOREIGN_KEY_CHECKS = 0');
    for (const table of ['ordens_servico','equipamentos','clientes','usuarios']) await db.execute(`TRUNCATE TABLE ${table}`);
    await db.execute('SET FOREIGN_KEY_CHECKS = 1');
    console.log('Tabelas de demonstração limpas. Execute npm run db:seed para recriar os dados.');
  } finally { await db.end(); }
}
main().catch(err => { console.error(err); process.exit(1); });
