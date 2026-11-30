# Estimativas e cronograma — TechOS

Escala relativa Fibonacci: 1, 2, 3, 5, 8 e 13 pontos. Pontos representam esforço/complexidade comparativa, não horas exatas.

| História | Escopo | Pontos | Sprint | Justificativa |
|---|---|---:|---|---|
| US01 | Login e autenticação | 8 | 3 | Hash de senha, JWT, middleware e tratamento de sessão. |
| US02 | Cadastro e consulta de clientes | 3 | 3 | CRUD com validação e integração REST. |
| US03 | Cadastro e consulta de equipamentos | 3 | 3 | CRUD com vínculo e integridade referencial do cliente. |
| US04 | Abertura de ordem de serviço | 5 | 3 | Validação de cliente/equipamento, protocolo e persistência. |
| US05 | Atualização do status da OS | 3 | 3 | Regras de status, validação e atualização via API. |
| US06 | Dashboard e relatórios resumidos | 5 | 3/4 | Consultas agregadas e apresentação de indicadores. |

## Distribuição proposta
- **Sprint 1 (Encontros 01–10):** concepção, requisitos, planejamento e documentação.
- **Sprint 2 (Encontros 11–20):** versionamento, modelos POO, padrões e estrutura MVC.
- **Sprint 3 (Encontros 21–30):** interface, endpoints, autenticação e integração.
- **Sprint 4 (Encontros 31–40):** banco, persistência, qualidade, CI, deploy e homologação.

A estimativa deverá ser revista quando houver evidência de complexidade diferente da prevista.
