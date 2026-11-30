class ClienteRepository {
  constructor(pool) { this.pool = pool; }
  async listar() { const [r] = await this.pool.execute('SELECT id, nome, telefone, email, criado_em AS criadoEm FROM clientes ORDER BY nome'); return r; }
  async buscar(id) { const [r] = await this.pool.execute('SELECT id, nome, telefone, email FROM clientes WHERE id = ?', [id]); return r[0] || null; }
  async criar(d) { const [r] = await this.pool.execute('INSERT INTO clientes (nome, telefone, email) VALUES (?, ?, ?)', [d.nome, d.telefone, d.email || null]); return this.buscar(r.insertId); }
  async atualizar(id, d) { await this.pool.execute('UPDATE clientes SET nome = ?, telefone = ?, email = ? WHERE id = ?', [d.nome, d.telefone, d.email || null, id]); return this.buscar(id); }
  async remover(id) { const [r] = await this.pool.execute('DELETE FROM clientes WHERE id = ?', [id]); return r.affectedRows > 0; }
}
module.exports = ClienteRepository;
