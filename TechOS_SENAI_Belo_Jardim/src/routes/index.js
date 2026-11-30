const express = require('express');
const UsuarioRepository = require('../repositories/UsuarioRepository');
const ClienteRepository = require('../repositories/ClienteRepository');
const EquipamentoRepository = require('../repositories/EquipamentoRepository');
const OrdemServicoRepository = require('../repositories/OrdemServicoRepository');
const AuthController = require('../controllers/AuthController');
const ClienteController = require('../controllers/ClienteController');
const EquipamentoController = require('../controllers/EquipamentoController');
const OrdemServicoController = require('../controllers/OrdemServicoController');
const DashboardController = require('../controllers/DashboardController');
const { authMiddleware } = require('../middlewares/authMiddleware');

function createApiRouter({ pool, jwtSecret, jwtExpiresIn = '8h', repositories = null }) {
  const router = express.Router();
  const repos = repositories || {
    usuarios: new UsuarioRepository(pool), clientes: new ClienteRepository(pool),
    equipamentos: new EquipamentoRepository(pool), ordens: new OrdemServicoRepository(pool)
  };
  const auth = new AuthController(repos.usuarios, jwtSecret, jwtExpiresIn);
  const clientes = new ClienteController(repos.clientes);
  const equipamentos = new EquipamentoController(repos.equipamentos, repos.clientes);
  const ordens = new OrdemServicoController(repos.ordens, repos.clientes, repos.equipamentos);
  const dashboard = new DashboardController(pool);
  const proteger = authMiddleware(jwtSecret);
  const asyncRoute = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

  router.get('/health', (req, res) => res.json({ sucesso: true, dados: { status: 'online' }, mensagem: 'TechOS API operacional.' }));
  router.post('/auth/login', asyncRoute(auth.login));
  router.use(proteger);
  router.get('/auth/me', asyncRoute(auth.me));
  router.get('/dashboard', asyncRoute(dashboard.resumo));

  router.get('/clientes', asyncRoute(clientes.listar));
  router.get('/clientes/:id', asyncRoute(clientes.buscar));
  router.post('/clientes', asyncRoute(clientes.criar));
  router.put('/clientes/:id', asyncRoute(clientes.atualizar));
  router.delete('/clientes/:id', asyncRoute(clientes.remover));

  router.get('/equipamentos', asyncRoute(equipamentos.listar));
  router.post('/equipamentos', asyncRoute(equipamentos.criar));
  router.put('/equipamentos/:id', asyncRoute(equipamentos.atualizar));
  router.delete('/equipamentos/:id', asyncRoute(equipamentos.remover));

  router.get('/os', asyncRoute(ordens.listar));
  router.get('/os/:id', asyncRoute(ordens.buscar));
  router.post('/os', asyncRoute(ordens.criar));
  router.put('/os/:id', asyncRoute(ordens.atualizar));
  router.delete('/os/:id', asyncRoute(ordens.remover));
  return router;
}
module.exports = createApiRouter;
