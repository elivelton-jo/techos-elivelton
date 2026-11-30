class UsuarioRepository {
  constructor(pool) { this.pool = pool; }
  async buscarPorEmail(email) {
    const [rows] = await this.pool.execute('SELECT id, nome, email, senha_hash AS senhaHash, perfil FROM usuarios WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  }
  async buscarPublicoPorId(id) {
    const [rows] = await this.pool.execute('SELECT id, nome, email, perfil FROM usuarios WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  }
}
module.exports = UsuarioRepository;
