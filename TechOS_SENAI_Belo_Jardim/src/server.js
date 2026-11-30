require('dotenv').config();
const { createApp } = require('./app');
const { getPool } = require('./config/database');
const port = Number(process.env.APP_PORT || 3000);
const app = createApp();
const server = app.listen(port, () => console.log(`TechOS disponível em http://localhost:${port}`));
async function shutdown() {
  console.log('Encerrando TechOS...');
  server.close(async () => { try { await getPool().end(); } catch (e) { console.error(e); } process.exit(0); });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
