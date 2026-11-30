function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const known = err.status && err.status >= 400 && err.status < 600;
  const status = known ? err.status : (err.code === 'ER_DUP_ENTRY' ? 409 : err.code === 'ER_NO_REFERENCED_ROW_2' ? 400 : 500);
  const mensagem = status === 409 ? 'Registro duplicado. Verifique os dados informados.' : status === 400 ? 'Referência inválida. Confira os registros relacionados.' : known ? err.message : 'Erro interno do servidor.';
  if (status >= 500) console.error(err);
  res.status(status).json({ sucesso: false, dados: null, mensagem });
}
module.exports = errorHandler;
