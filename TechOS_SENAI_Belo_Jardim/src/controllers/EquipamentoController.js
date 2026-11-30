const Equipamento = require('../models/Equipamento');
const { sucesso, erro } = require('../utils/responses');
class EquipamentoController {
  constructor(repo, clienteRepo) { this.repo = repo; this.clientes = clienteRepo; }
  listar = async (req, res) => sucesso(res, await this.repo.listar());
  criar = async (req, res) => {
    let dados; try { dados = new Equipamento(req.body || {}); } catch (e) { throw erro(400, e.message); }
    if (!(await this.clientes.buscar(dados.clienteId))) throw erro(400, 'Cliente informado não existe.');
    return sucesso(res, await this.repo.criar(dados), 'Equipamento cadastrado.', 201);
  };
  atualizar = async (req, res) => {
    let dados; try { dados = new Equipamento(req.body || {}); } catch (e) { throw erro(400, e.message); }
    if (!(await this.repo.buscar(Number(req.params.id)))) throw erro(404, 'Equipamento não encontrado.');
    if (!(await this.clientes.buscar(dados.clienteId))) throw erro(400, 'Cliente informado não existe.');
    return sucesso(res, await this.repo.atualizar(Number(req.params.id), dados), 'Equipamento atualizado.');
  };
  remover = async (req, res) => { const ok = await this.repo.remover(Number(req.params.id)); if (!ok) throw erro(404, 'Equipamento não encontrado.'); return sucesso(res, null, 'Equipamento removido.'); };
}
module.exports = EquipamentoController;
