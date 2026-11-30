const jwt = require('jsonwebtoken');
function authMiddleware(secret) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Autenticação necessária.' });
    try { req.usuario = jwt.verify(token, secret); return next(); }
    catch { return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Token inválido ou expirado.' }); }
  };
}
function authorize(...perfis) {
  return (req, res, next) => perfis.includes(req.usuario?.perfil)
    ? next()
    : res.status(403).json({ sucesso: false, dados: null, mensagem: 'Acesso não autorizado para este perfil.' });
}
module.exports = { authMiddleware, authorize };
