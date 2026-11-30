function sucesso(res, dados, mensagem = 'Operação realizada com sucesso.', status = 200) {
  return res.status(status).json({ sucesso: true, dados, mensagem });
}
function erro(status, mensagem) { const e = new Error(mensagem); e.status = status; return e; }
module.exports = { sucesso, erro };
