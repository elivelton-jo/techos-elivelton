const { sucesso } = require('../utils/responses');
class DashboardController {
  constructor(pool) { this.pool = pool; }
  resumo = async (req, res) => {
    const [os] = await this.pool.execute(`SELECT COUNT(*) AS total, SUM(status='ABERTA') AS abertas, SUM(status='EM_ANDAMENTO') AS emAndamento, SUM(status='CONCLUIDA') AS concluidas FROM ordens_servico`);
    const [clientes] = await this.pool.execute('SELECT COUNT(*) AS total FROM clientes');
    const [recentes] = await this.pool.execute(`SELECT os.id, c.nome AS cliente, e.modelo AS equipamento, os.status, os.criado_em AS criadoEm FROM ordens_servico os JOIN clientes c ON c.id=os.cliente_id JOIN equipamentos e ON e.id=os.equipamento_id ORDER BY os.criado_em DESC LIMIT 5`);
    return sucesso(res, { ordens: os[0], totalClientes: clientes[0].total, recentes });
  };
}
module.exports = DashboardController;
