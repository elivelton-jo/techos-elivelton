require('dotenv').config();
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
async function main() {
  const db = await mysql.createConnection({ host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'root', password: process.env.DB_PASS || '', database: process.env.DB_NAME || 'techos_db' });
  try {
    const email = 'admin@techos.local';
    const [found] = await db.execute('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (!found.length) {
      const hash = await bcrypt.hash('TechOS@2026!', 10);
      await db.execute('INSERT INTO usuarios (nome,email,senha_hash,perfil) VALUES (?,?,?,?)', ['Administrador TechOS', email, hash, 'ADMIN']);
    }
    const [clients] = await db.execute('SELECT id FROM clientes ORDER BY id LIMIT 2');
    let clientIds = clients.map(x => x.id);
    if (clientIds.length === 0) {
      const [a] = await db.execute('INSERT INTO clientes (nome,telefone,email) VALUES (?,?,?)', ['Indústria Pernambucana Ltda','(81) 99999-1111','contato@industria.local']);
      const [b] = await db.execute('INSERT INTO clientes (nome,telefone,email) VALUES (?,?,?)', ['Comércio Belo Jardim S/A','(81) 98888-2222','contato@comercio.local']);
      clientIds = [a.insertId, b.insertId];
    }
    const [equip] = await db.execute('SELECT id FROM equipamentos LIMIT 1');
    if (!equip.length) {
      await db.execute('INSERT INTO equipamentos (cliente_id,modelo,numero_serie) VALUES (?,?,?)', [clientIds[0], 'Servidor Dell PowerEdge T40', 'SN-BR-2026-001']);
      await db.execute('INSERT INTO equipamentos (cliente_id,modelo,numero_serie) VALUES (?,?,?)', [clientIds[1] || clientIds[0], 'Workstation Lenovo ThinkStation', 'SN-BR-2026-002']);
    }
    const [os] = await db.execute('SELECT id FROM ordens_servico LIMIT 1');
    if (!os.length) {
      const [eqs] = await db.execute('SELECT id,cliente_id FROM equipamentos ORDER BY id LIMIT 2');
      for (let i=0;i<eqs.length;i++) await db.execute('INSERT INTO ordens_servico (cliente_id,equipamento_id,descricao_defeito,status,valor_servico) VALUES (?,?,?,?,?)', [eqs[i].cliente_id, eqs[i].id, i===0 ? 'Equipamento não inicia após queda de energia.' : 'Lentidão e superaquecimento durante o uso.', i===0 ? 'ABERTA' : 'EM_ANDAMENTO', 0]);
    }
    console.log('Dados de demonstração verificados/criados.');
    console.log('Acesso local: admin@techos.local | TechOS@2026! (troque a senha antes de qualquer uso real).');
  } finally { await db.end(); }
}
main().catch(err => { console.error('Falha no seed:', err.message); process.exit(1); });
