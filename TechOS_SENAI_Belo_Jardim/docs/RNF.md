# Requisitos Não Funcionais (RNF) — TechOS

Os valores abaixo são metas verificáveis para a aplicação. As medições reais devem ser registradas no Encontro 34 e a auditoria de acessibilidade deve ser executada no Encontro 35.

| ID | Categoria ISO/IEC 25010 | Requisito mensurável | Verificação |
|---|---|---|---|
| RNF01 | Eficiência de desempenho | A API deverá responder em até 250 ms no percentil 95, sob 50 requisições simultâneas, no ambiente de referência. | Autocannon/JMeter; registrar p95 e ambiente. |
| RNF02 | Segurança | Senhas deverão ser armazenadas exclusivamente com bcrypt, custo mínimo 10. | Inspeção do banco e teste de autenticação. |
| RNF03 | Segurança | Rotas privadas deverão exigir JWT Bearer com expiração padrão de 8 horas. | Testes 401 sem token, token inválido e token expirado. |
| RNF04 | Usabilidade / acessibilidade | Contraste de texto normal mínimo 4,5:1 e navegação completa por teclado nas telas essenciais. | Lighthouse e inspeção manual. |
| RNF05 | Compatibilidade | Interface deverá funcionar nas versões atuais de Chrome, Edge e Firefox e em viewport móvel de 375 px. | Testes manuais responsivos. |
| RNF06 | Confiabilidade | Falhas de validação deverão retornar JSON padronizado e status HTTP 4xx, sem derrubar o processo. | Testes de API e logs. |
| RNF07 | Manutenibilidade | Código de servidor deverá ser separado em rotas, controllers, repositories, models e middlewares; testes automatizados deverão executar pelo comando `npm test`. | Revisão da estrutura e CI. |
| RNF08 | Portabilidade | A aplicação deverá iniciar em Node.js 20+ e MySQL 8.0+ com configuração por variáveis de ambiente, sem credenciais fixas no código. | Instalação em ambiente limpo. |
| RNF09 | Segurança | Consultas com dados externos deverão utilizar parâmetros preparados; nenhum valor de formulário poderá ser concatenado ao SQL. | Revisão do repositório e testes. |
| RNF10 | Usabilidade | As ações principais (login, cadastro de OS e atualização de status) deverão apresentar feedback em até 1 segundo após resposta da API. | Teste manual com DevTools. |

**Nota:** ISO/IEC 25010 orienta as características de qualidade; os limites numéricos desta tabela são metas específicas do projeto, não valores impostos pela norma.
