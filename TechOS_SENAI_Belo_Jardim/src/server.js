require('dotenv').config();

const { createApp } = require('./app');
const { getPool } = require('./config/database');

// Prioriza a porta fornecida pela hospedagem.
const port = Number(
  process.env.PORT || process.env.APP_PORT || 3000
);

const app = createApp();

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`TechOS disponível na porta ${port}`);
});

async function shutdown() {
  console.log('Encerrando TechOS...');

  server.close(async () => {
    try {
      await getPool().end();
    } catch (error) {
      console.error(error);
    }

    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);