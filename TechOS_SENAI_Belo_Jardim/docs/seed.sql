USE techos_db;
-- Massa de dados adicional; o usuário administrador é criado por npm run db:seed com hash bcrypt.
INSERT INTO clientes (nome, telefone, email) VALUES
('Indústria Pernambucana Ltda', '(81) 99999-1111', 'contato@industria.local'),
('Comércio Belo Jardim S/A', '(81) 98888-2222', 'contato@comercio.local');

INSERT INTO equipamentos (cliente_id, modelo, numero_serie) VALUES
(1, 'Servidor Dell PowerEdge T40', 'SN-BR-2026-001'),
(2, 'Workstation Lenovo ThinkStation', 'SN-BR-2026-002');

INSERT INTO ordens_servico (cliente_id, equipamento_id, descricao_defeito, status, valor_servico) VALUES
(1, 1, 'Equipamento não inicia após queda de energia.', 'ABERTA', 0.00),
(2, 2, 'Lentidão e superaquecimento durante o uso.', 'EM_ANDAMENTO', 250.00);
