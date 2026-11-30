const OrdemServicoFactory = require('../factories/OrdemServicoFactory');
const OrdemServico = require('../models/OrdemServico');
const { sucesso, erro } = require('../utils/responses');
class OrdemServicoController {
  constructor(repo, clienteRepo, equipamentoRepo) { this.repo = repo; this.clientes = clienteRepo; this.equipamentos = equipamentoRepo; }
  listar = async (req, res) => {
    const status = req.query.status;
    if (status && !OrdemServico.STATUS_VALIDOS.includes(status)) throw erro(400, 'Filtro de status inválido.');
    return sucesso(res, await this.repo.listar(status));
  };
  buscar = async (req, res) => { const item = await this.repo.buscar(Number(req.params.id)); if (!item) throw erro(404, 'Ordem de serviço não encontrada.'); return sucesso(res, item); };
  criar = async (req, res) => {
    let os; try { os = OrdemServicoFactory.criar(req.body || {}); } catch (e) { throw erro(400, e.message); }
    if (!(await this.clientes.buscar(os.clienteId))) throw erro(400, 'Cliente informado não existe.');
    const equipamento = await this.equipamentos.buscar(os.equipamentoId);
    if (!equipamento) throw erro(400, 'Equipamento informado não existe.');
    if (Number(equipamento.clienteId) !== os.clienteId) throw erro(400, 'O equipamento deve pertencer ao cliente selecionado.');
    return sucesso(res, await this.repo.criar(os), 'Ordem de serviço aberta.', 201);
  };
  atualizar = async (req, res) => {
    const id = Number(req.params.id); const atual = await this.repo.buscar(id);
    if (!atual) throw erro(404, 'Ordem de serviço não encontrada.');
    const dados = req.body || {}; const permitidos = {};
    if (dados.status !== undefined) { if (!OrdemServico.STATUS_VALIDOS.includes(dados.status)) throw erro(400, 'Status inválido.'); permitidos.status = dados.status; }
    if (dados.tecnicoId !== undefined) permitidos.tecnicoId = dados.tecnicoId ? Number(dados.tecnicoId) : null;
    if (dados.valorServico !== undefined) { const valor = Number(dados.valorServico); if (!Number.isFinite(valor) || valor < 0) throw erro(400, 'Valor do serviço inválido.'); permitidos.valorServico = valor; }
    if (dados.descricaoDefeito !== undefined) { if (!String(dados.descricaoDefeito).trim()) throw erro(400, 'A descrição não pode ficar vazia.'); permitidos.descricaoDefeito = String(dados.descricaoDefeito).trim(); }
    if (!Object.keys(permitidos).length) throw erro(400, 'Informe ao menos um campo para atualizar.');
    return sucesso(res, await this.repo.atualizar(id, permitidos), 'Ordem de serviço atualizada.');
  };
  remover = async (req, res) => { const ok = await this.repo.remover(Number(req.params.id)); if (!ok) throw erro(404, 'Ordem de serviço não encontrada.'); return sucesso(res, null, 'Ordem de serviço removida.'); };
}
module.exports = OrdemServicoController;
