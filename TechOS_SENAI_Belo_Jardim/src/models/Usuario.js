class Usuario {
  #senhaHash;
  constructor({ id = null, nome, email, senhaHash, perfil = 'ATENDENTE' }) {
    if (!nome || !String(nome).trim()) throw new Error('Nome do usuário é obrigatório.');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('E-mail inválido.');
    if (!senhaHash) throw new Error('Hash da senha é obrigatório.');
    this.id = id;
    this.nome = String(nome).trim();
    this.email = String(email).trim().toLowerCase();
    this.#senhaHash = senhaHash;
    this.perfil = perfil;
  }
  getSenhaHash() { return this.#senhaHash; }
  obterPermissoes() { return ['VISUALIZAR_OS', 'CRIAR_OS']; }
  toJSON() { return { id: this.id, nome: this.nome, email: this.email, perfil: this.perfil }; }
}
module.exports = Usuario;
