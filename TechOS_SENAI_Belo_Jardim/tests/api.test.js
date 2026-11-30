const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const bcrypt = require('bcryptjs');
const { createApp } = require('../src/app');

const SECRET = 'teste-segredo-local-com-mais-de-32-caracteres';
const passwordHash = bcrypt.hashSync('SenhaTeste@123', 10);
const orders = [];
const repositories = {
  usuarios: { async buscarPorEmail(email) { return email === 'teste@techos.local' ? { id: 1, nome: 'Usuário Teste', email, senhaHash: passwordHash, perfil: 'ADMIN' } : null; } },
  clientes: { async buscar(id) { return id === 1 ? { id:1, nome:'Cliente Teste' } : null; } },
  equipamentos: { async buscar(id) { return id === 1 ? { id:1, clienteId:1, modelo:'Notebook Teste' } : null; } },
  ordens: {
    async criar(data) { const row = { id: orders.length + 1, ...data }; orders.push(row); return row; },
    async listar() { return orders; },
    async buscar(id) { return orders.find(x => x.id === id) || null; },
    async atualizar(id, data) { const row = orders.find(x => x.id === id); if (row) Object.assign(row, data); return row || null; },
    async remover(id) { const i = orders.findIndex(x => x.id === id); if (i < 0) return false; orders.splice(i,1); return true; }
  }
};
const pool = { async execute(sql) { if (sql.includes('COUNT(*)')) return [[{total:0,abertas:0,emAndamento:0,concluidas:0}]]; return [[{total:0}]]; } };
const app = createApp({ pool, jwtSecret: SECRET, repositories, testMode: true });
let token;

test('POST /api/auth/login autentica usuário válido e retorna JWT', async () => {
  const response = await request(app).post('/api/auth/login').send({ email:'teste@techos.local', senha:'SenhaTeste@123' });
  assert.equal(response.status, 200); assert.equal(response.body.sucesso, true); assert.ok(response.body.dados.token); token = response.body.dados.token;
});

test('POST /api/auth/login rejeita credenciais inválidas', async () => {
  const response = await request(app).post('/api/auth/login').send({ email:'teste@techos.local', senha:'errada' });
  assert.equal(response.status, 401); assert.equal(response.body.sucesso, false);
});

test('GET /api/os bloqueia acesso sem token JWT', async () => {
  const response = await request(app).get('/api/os');
  assert.equal(response.status, 401);
});

test('POST /api/os cria uma ordem e GET /api/os lista a ordem criada', async () => {
  const created = await request(app).post('/api/os').set('Authorization', `Bearer ${token}`).send({ clienteId:1, equipamentoId:1, descricaoDefeito:'Não liga.' });
  assert.equal(created.status, 201); assert.equal(created.body.dados.status, 'ABERTA');
  const listed = await request(app).get('/api/os').set('Authorization', `Bearer ${token}`);
  assert.equal(listed.status, 200); assert.equal(listed.body.dados.length, 1);
});
