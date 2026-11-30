const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sucesso, erro } = require('../utils/responses');
class AuthController {
  constructor(usuarioRepository, jwtSecret, jwtExpiresIn = '8h') { this.usuarios = usuarioRepository; this.jwtSecret = jwtSecret; this.jwtExpiresIn = jwtExpiresIn; }
  login = async (req, res) => {
    const { email, senha } = req.body || {};
    if (!email || !senha) throw erro(400, 'Informe e-mail e senha.');
    const usuario = await this.usuarios.buscarPorEmail(String(email).trim().toLowerCase());
    if (!usuario || !(await bcrypt.compare(String(senha), usuario.senhaHash))) throw erro(401, 'E-mail ou senha inválidos.');
    const token = jwt.sign({ sub: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil }, this.jwtSecret, { expiresIn: this.jwtExpiresIn });
    return sucesso(res, { token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil } }, 'Login realizado.');
  };
  me = async (req, res) => sucesso(res, req.usuario, 'Usuário autenticado.');
}
module.exports = AuthController;
