const Usuario = require('./Usuario');
class Tecnico extends Usuario {
  constructor(dados) {
    super({ ...dados, perfil: 'TECNICO' });
    this.especialidade = dados.especialidade || 'Geral';
  }
  obterPermissoes() { return ['VISUALIZAR_OS', 'ATUALIZAR_OS', 'FINALIZAR_OS']; }
}
module.exports = Tecnico;
