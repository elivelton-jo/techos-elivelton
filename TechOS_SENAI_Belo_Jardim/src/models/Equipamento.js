class Equipamento {
  constructor({ id = null, clienteId, modelo, numeroSerie = null }) {
    if (!Number.isInteger(Number(clienteId)) || Number(clienteId) < 1) throw new Error('Cliente inválido.');
    if (!modelo || !String(modelo).trim()) throw new Error('Modelo do equipamento é obrigatório.');
    this.id = id;
    this.clienteId = Number(clienteId);
    this.modelo = String(modelo).trim();
    this.numeroSerie = numeroSerie ? String(numeroSerie).trim() : null;
  }
}
module.exports = Equipamento;
