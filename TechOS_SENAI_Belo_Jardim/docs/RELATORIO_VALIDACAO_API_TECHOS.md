# RELATÓRIO DE VALIDAÇÃO DA API — TECHOS

**Aluno:** José Elivelton  
**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Unidade Curricular:** Desenvolvimento de Sistemas — Projeto TechOS  
**Docente:** Ryan Oliveira  
**Data:** 02/12/2026

## 1. Objetivo

Registrar a validação funcional da API REST do sistema TechOS, incluindo a documentação interativa disponibilizada pelo Swagger UI, a autenticação e o acesso aos principais recursos da aplicação.

## 2. Ambiente

- Aplicação executada localmente com Node.js e Express.
- Banco de dados MySQL utilizado pelo projeto.
- Documentação OpenAPI 3.0.3 em `docs/openapi.yaml`.
- Interface Swagger UI disponibilizada em `/api-docs`.

## 3. Verificações registradas

| Verificação | Resultado registrado |
|---|---|
| Abertura da interface Swagger UI | Concluída |
| `GET /health` — disponibilidade da API | Concluída |
| `POST /auth/login` — autenticação e emissão de JWT | Concluída |
| `GET /auth/me` — consulta do usuário autenticado | Concluída |
| `GET /dashboard` — consulta dos indicadores | Concluída |
| `GET /clientes` — listagem de clientes | Concluída |
| `GET /equipamentos` — listagem de equipamentos | Concluída |
| `GET /os` — listagem de ordens de serviço | Concluída |
| Acesso a rota protegida sem token — bloqueio HTTP 401 | Concluída |

Os resultados acima correspondem aos itens assinalados como concluídos durante a validação manual. Não foram anexados neste relatório capturas das respostas HTTP nem logs individuais do Swagger.

## 4. Testes automatizados previamente executados

A suíte de testes automatizados executada anteriormente com `npm test` apresentou os seguintes resultados:

- Total de testes: 4.
- Testes aprovados: 4.
- Testes reprovados: 0.

Os cenários cobriram login válido, rejeição de credenciais inválidas, bloqueio de rota sem token JWT e criação/listagem de Ordens de Serviço.

## 5. Resultado e conclusão

A interface Swagger UI foi aberta no ambiente local e os itens de validação manual listados neste relatório foram registrados como concluídos. A suíte automatizada anteriormente executada também apresentou quatro testes aprovados e nenhuma falha.

Esses resultados documentam uma validação funcional inicial da API do TechOS. Eles não representam certificação de segurança, teste de carga ou homologação em ambiente de produção.

## 6. Próximas melhorias

- Anexar capturas de tela das respostas HTTP no Swagger UI.
- Ampliar a suíte automatizada para cobrir clientes, equipamentos, dashboard e atualização/exclusão de Ordens de Serviço.
- Validar a documentação OpenAPI contra todos os contratos reais da API.
- Repetir os testes em ambiente de homologação antes do deploy.
