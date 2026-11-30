# Roteiro de demonstração e homologação — TechOS

1. Abrir a aplicação e realizar login com usuário de demonstração criado pelo seed.
2. Apresentar o painel e explicar os indicadores de ordens abertas, em andamento, concluídas e total de clientes.
3. Cadastrar um cliente na tela Clientes.
4. Cadastrar um equipamento associado ao cliente.
5. Abrir uma ordem de serviço para o equipamento e mostrar o protocolo gerado.
6. Atualizar o status para Em andamento e depois Concluída.
7. Demonstrar os filtros de status e busca na listagem.
8. Fazer logout e demonstrar que uma página protegida redireciona ao login.
9. Demonstrar a coleção Postman e a resposta 401 de rota privada sem token.
10. Apresentar estrutura MVC, schema SQL, testes automatizados, documentação OpenAPI e workflow do GitHub Actions.

## Homologação
- [ ] Login válido e inválido
- [ ] Cadastro/listagem/atualização/exclusão de clientes
- [ ] Cadastro/listagem/atualização/exclusão de equipamentos
- [ ] Abertura/listagem/atualização/exclusão de ordens
- [ ] Verificação de vínculo cliente/equipamento
- [ ] Rota privada bloqueada sem JWT
- [ ] Responsividade em largura de 375 px
- [ ] Testes e pipeline CI aprovados
- [ ] Backup e variáveis de ambiente revisados
