const Usuario = require('./Usuario');
class Atendente extends Usuario {
  constructor(dados) { super({ ...dados, perfil: 'ATENDENTE' }); }
  obterPermissoes() { return ['VISUALIZAR_CLIENTES', 'GERENCIAR_CLIENTES', 'CRIAR_OS', 'VISUALIZAR_OS']; }
}
module.exports = Atendente;
