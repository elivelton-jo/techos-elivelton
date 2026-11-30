# User Stories — TechOS

## US01 — Login e autenticação
**Como** usuário cadastrado, **quero** entrar com e-mail e senha, **para** acessar as funcionalidades autorizadas.
- Dado que informo credenciais válidas, quando envio o formulário, então recebo token JWT e dados públicos do usuário.
- Dado que informo credenciais inválidas, quando envio, então recebo HTTP 401 sem token.
- Dado que não envio token a uma rota privada, quando faço a requisição, então recebo HTTP 401.

## US02 — Cadastro de clientes
**Como** atendente, **quero** cadastrar e consultar clientes, **para** associar equipamentos e ordens aos seus proprietários.
- Dado nome e telefone válidos, quando salvo, então o cliente é criado com HTTP 201.
- Dado um cliente existente, quando consulto a listagem, então ele aparece nos resultados.

## US03 — Cadastro de equipamentos
**Como** atendente, **quero** registrar equipamentos vinculados a clientes, **para** manter o histórico técnico correto.
- Dado um cliente existente e um modelo, quando salvo o equipamento, então ele é persistido.
- Dado um cliente inexistente, quando tento cadastrar, então recebo erro de validação.

## US04 — Abertura de ordem de serviço
**Como** atendente, **quero** abrir uma OS para cliente e equipamento, **para** iniciar o atendimento técnico.
- Dado cliente e equipamento do mesmo proprietário, quando salvo a OS, então recebo HTTP 201 e status ABERTA.
- Dado equipamento de outro cliente, quando tento salvar, então recebo HTTP 400.

## US05 — Atualização de status
**Como** técnico, **quero** atualizar o status de uma OS, **para** informar a evolução do atendimento.
- Dado uma OS existente, quando altero para EM_ANDAMENTO ou CONCLUIDA, então o novo status é persistido.
- Dado um status não permitido, quando envio a atualização, então recebo HTTP 400.

## US06 — Dashboard e acompanhamento
**Como** gestor, **quero** visualizar totais por status e clientes cadastrados, **para** acompanhar a operação.
- Dado que existem registros, quando abro o painel, então vejo indicadores e ordens recentes.
