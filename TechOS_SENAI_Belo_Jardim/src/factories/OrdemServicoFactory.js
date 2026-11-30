const OrdemServico = require('../models/OrdemServico');
class OrdemServicoFactory {
  static criar(dados) { return new OrdemServico({ ...dados, status: dados.status || 'ABERTA' }); }
}
module.exports = OrdemServicoFactory;
