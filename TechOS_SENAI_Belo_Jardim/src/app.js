const express = require('express');
const path = require('node:path');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const createApiRouter = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const { getPool } = require('./config/database');
const fs = require('node:fs');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yaml');

function createApp(options = {}) {
  const app = express();
  const openApiPath = path.join(__dirname, '..', 'docs', 'openapi.yaml');

const openApiDocument = YAML.parse(
  fs.readFileSync(openApiPath, 'utf8')
);
  const pool = options.pool || getPool();
  const jwtSecret = options.jwtSecret || process.env.JWT_SECRET;
  if (!jwtSecret) throw new Error('JWT_SECRET não configurado. Crie o arquivo .env.');

  app.disable('x-powered-by');
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));
  const origin = process.env.CORS_ORIGIN || 'http://localhost:3000';
  app.use(cors({ origin: options.testMode ? true : origin.split(',').map(v => v.trim()), methods: ['GET','POST','PUT','DELETE'], allowedHeaders: ['Content-Type','Authorization'] }));
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false }));
  app.use('/api', createApiRouter({ pool, jwtSecret, jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h', repositories: options.repositories }));
  app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument)
);
  app.use(express.static(path.join(__dirname, 'views')));
  app.get('/', (req, res) => res.redirect('/login.html'));
  app.use((req, res) => res.status(404).json({ sucesso: false, dados: null, mensagem: 'Rota não encontrada.' }));
  app.use(errorHandler);
  return app;
}
module.exports = { createApp };
