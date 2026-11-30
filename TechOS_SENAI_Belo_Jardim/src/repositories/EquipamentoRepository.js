class EquipamentoRepository {
  constructor(pool) { this.pool = pool; }
  async listar() { const [r] = await this.pool.execute(`SELECT e.id, e.cliente_id AS clienteId, c.nome AS cliente, e.modelo, e.numero_serie AS numeroSerie FROM equipamentos e JOIN clientes c ON c.id = e.cliente_id ORDER BY e.id DESC`); return r; }
  async buscar(id) { const [r] = await this.pool.execute('SELECT id, cliente_id AS clienteId, modelo, numero_serie AS numeroSerie FROM equipamentos WHERE id = ?', [id]); return r[0] || null; }
  async criar(d) { const [r] = await this.pool.execute('INSERT INTO equipamentos (cliente_id, modelo, numero_serie) VALUES (?, ?, ?)', [d.clienteId, d.modelo, d.numeroSerie || null]); return this.buscar(r.insertId); }
  async atualizar(id, d) { await this.pool.execute('UPDATE equipamentos SET cliente_id = ?, modelo = ?, numero_serie = ? WHERE id = ?', [d.clienteId, d.modelo, d.numeroSerie || null, id]); return this.buscar(id); }
  async remover(id) { const [r] = await this.pool.execute('DELETE FROM equipamentos WHERE id = ?', [id]); return r.affectedRows > 0; }
}
module.exports = EquipamentoRepository;
