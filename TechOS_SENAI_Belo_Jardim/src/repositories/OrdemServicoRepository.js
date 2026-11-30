class OrdemServicoRepository {
  constructor(pool) { this.pool = pool; }
  async listar(status) {
    let sql = `SELECT os.id, os.cliente_id AS clienteId, c.nome AS cliente, os.equipamento_id AS equipamentoId, e.modelo AS equipamento, os.tecnico_id AS tecnicoId, u.nome AS tecnico, os.descricao_defeito AS descricaoDefeito, os.status, os.valor_servico AS valorServico, os.criado_em AS criadoEm FROM ordens_servico os JOIN clientes c ON c.id = os.cliente_id JOIN equipamentos e ON e.id = os.equipamento_id LEFT JOIN usuarios u ON u.id = os.tecnico_id`;
    const params = [];
    if (status) { sql += ' WHERE os.status = ?'; params.push(status); }
    sql += ' ORDER BY os.criado_em DESC';
    const [rows] = await this.pool.execute(sql, params);
    return rows;
  }
  async buscar(id) {
    const [r] = await this.pool.execute(`SELECT os.id, os.cliente_id AS clienteId, c.nome AS cliente, os.equipamento_id AS equipamentoId, e.modelo AS equipamento, os.tecnico_id AS tecnicoId, os.descricao_defeito AS descricaoDefeito, os.status, os.valor_servico AS valorServico, os.criado_em AS criadoEm FROM ordens_servico os JOIN clientes c ON c.id=os.cliente_id JOIN equipamentos e ON e.id=os.equipamento_id WHERE os.id = ?`, [id]);
    return r[0] || null;
  }
  async criar(d) {
    const [r] = await this.pool.execute('INSERT INTO ordens_servico (cliente_id, equipamento_id, tecnico_id, descricao_defeito, status, valor_servico) VALUES (?, ?, ?, ?, ?, ?)', [d.clienteId, d.equipamentoId, d.tecnicoId || null, d.descricaoDefeito, d.status, d.valorServico]);
    return this.buscar(r.insertId);
  }
  async atualizar(id, d) {
    const campos = []; const valores = [];
    for (const [key, column] of [['status','status'], ['tecnicoId','tecnico_id'], ['valorServico','valor_servico'], ['descricaoDefeito','descricao_defeito']]) {
      if (d[key] !== undefined) { campos.push(`${column} = ?`); valores.push(d[key]); }
    }
    if (!campos.length) return this.buscar(id);
    valores.push(id);
    await this.pool.execute(`UPDATE ordens_servico SET ${campos.join(', ')} WHERE id = ?`, valores);
    return this.buscar(id);
  }
  async remover(id) { const [r] = await this.pool.execute('DELETE FROM ordens_servico WHERE id = ?', [id]); return r.affectedRows > 0; }
}
module.exports = OrdemServicoRepository;
