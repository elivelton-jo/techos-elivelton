const STATUS_VALIDOS = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA'];
class OrdemServico {
  constructor({ id = null, clienteId, equipamentoId, tecnicoId = null, descricaoDefeito, status = 'ABERTA', valorServico = 0 }) {
    if (!Number.isInteger(Number(clienteId)) || Number(clienteId) < 1) throw new Error('Cliente inválido.');
    if (!Number.isInteger(Number(equipamentoId)) || Number(equipamentoId) < 1) throw new Error('Equipamento inválido.');
    if (!descricaoDefeito || !String(descricaoDefeito).trim()) throw new Error('Descreva o defeito.');
    if (!STATUS_VALIDOS.includes(status)) throw new Error('Status de ordem de serviço inválido.');
    if (!Number.isFinite(Number(valorServico)) || Number(valorServico) < 0) throw new Error('Valor do serviço inválido.');
    this.id = id;
    this.clienteId = Number(clienteId);
    this.equipamentoId = Number(equipamentoId);
    this.tecnicoId = tecnicoId ? Number(tecnicoId) : null;
    this.descricaoDefeito = String(descricaoDefeito).trim();
    this.status = status;
    this.valorServico = Number(valorServico);
  }
  atualizarStatus(novoStatus) {
    if (!STATUS_VALIDOS.includes(novoStatus)) throw new Error('Status de ordem de serviço inválido.');
    this.status = novoStatus;
  }
  static get STATUS_VALIDOS() { return STATUS_VALIDOS; }
}
module.exports = OrdemServico;
