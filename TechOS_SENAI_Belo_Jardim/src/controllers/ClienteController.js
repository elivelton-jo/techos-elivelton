const { sucesso, erro } = require('../utils/responses');
class ClienteController {
  constructor(repo) { this.repo = repo; }
  listar = async (req, res) => sucesso(res, await this.repo.listar());
  buscar = async (req, res) => { const item = await this.repo.buscar(Number(req.params.id)); if (!item) throw erro(404, 'Cliente não encontrado.'); return sucesso(res, item); };
  criar = async (req, res) => {
    const { nome, telefone, email } = req.body || {};
    if (!nome?.trim() || !telefone?.trim()) throw erro(400, 'Nome e telefone são obrigatórios.');
    return sucesso(res, await this.repo.criar({ nome: nome.trim(), telefone: telefone.trim(), email: email?.trim() || null }), 'Cliente cadastrado.', 201);
  };
  atualizar = async (req, res) => {
    const { nome, telefone, email } = req.body || {};
    if (!nome?.trim() || !telefone?.trim()) throw erro(400, 'Nome e telefone são obrigatórios.');
    const atual = await this.repo.buscar(Number(req.params.id)); if (!atual) throw erro(404, 'Cliente não encontrado.');
    return sucesso(res, await this.repo.atualizar(Number(req.params.id), { nome: nome.trim(), telefone: telefone.trim(), email: email?.trim() || null }), 'Cliente atualizado.');
  };
  remover = async (req, res) => { const ok = await this.repo.remover(Number(req.params.id)); if (!ok) throw erro(404, 'Cliente não encontrado.'); return sucesso(res, null, 'Cliente removido.'); };
}
module.exports = ClienteController;
