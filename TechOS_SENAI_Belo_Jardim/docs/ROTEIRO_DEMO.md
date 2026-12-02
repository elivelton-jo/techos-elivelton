# ROTEIRO DE DEMONSTRAÇÃO E HOMOLOGAÇÃO — TECHOS

**Aluno:** José Elivelton  
**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Projeto:** TechOS — Gestão de Ordens de Serviço

## 1. Objetivo

Apresentar as funcionalidades do sistema TechOS e orientar sua validação em ambiente local.

## 2. Preparação

- Iniciar o MySQL pelo XAMPP.
- Executar a aplicação Node.js.
- Acessar o sistema pelo navegador em http://localhost:3000.
- Confirmar que o banco techos_db está disponível.
- Executar o script de demonstração quando necessário: npm run db:seed.

## 3. Credenciais de demonstração

E-mail: admin@techos.local

Senha inicial: TechOS@2026!

Observação: a senha é destinada exclusivamente ao ambiente acadêmico local. O script seed não redefine a senha de um administrador que já exista. Não utilizar essas credenciais em produção.

## 4. Roteiro de apresentação

### Etapa 1 — Autenticação
Acessar a tela de login e demonstrar a autenticação do administrador.

### Etapa 2 — Dashboard
Apresentar os indicadores de Ordens de Serviço, quantidade de clientes e atendimentos recentes.

### Etapa 3 — Clientes
Demonstrar a listagem, o cadastro, a consulta, a atualização e a exclusão de clientes.

### Etapa 4 — Equipamentos
Demonstrar o cadastro e gerenciamento dos equipamentos vinculados aos clientes.

### Etapa 5 — Ordens de Serviço
Apresentar a abertura de uma OS, consulta, filtragem por status e atualização do atendimento.

### Etapa 6 — Segurança
Demonstrar a autenticação JWT e o bloqueio de rotas privadas sem token válido.

### Etapa 7 — Banco de dados
Apresentar o banco MySQL e seus relacionamentos entre usuários, clientes, equipamentos e ordens de serviço.

## 5. Evidências técnicas

O projeto possui:
- Código organizado em arquitetura MVC.
- API REST com autenticação JWT.
- Persistência de dados no MySQL.
- Documentação OpenAPI e Swagger UI.
- Testes automatizados.
- Integração Contínua com GitHub Actions.

## 6. Situação da homologação

A rotina de preparação dos dados de demonstração foi executada com sucesso no ambiente local.

A apresentação final dos fluxos deverá ser realizada com a aplicação em execução.

A publicação em hospedagem HTTPS permanece pendente.

## 7. Conclusão

O TechOS reúne as funcionalidades de gestão de clientes, equipamentos e Ordens de Serviço propostas para o projeto acadêmico.

**Responsável pelo desenvolvimento: José Elivelton.**
