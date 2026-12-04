# RELATÓRIO DE QUALIDADE DE SOFTWARE — TECHOS

**Aluno:** José Elivelton  
**Instituição:** SENAI PE — Unidade Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Unidade Curricular:** Desenvolvimento de Sistemas  
**Docente Responsável:** Ryan Oliveira  
**Projeto:** TechOS — Sistema de Gestão de Ordens de Serviço  
**Data dos testes:** 02/12/2026

---

## 1. OBJETIVO

Este relatório apresenta os resultados dos testes automatizados, da análise de cobertura de código e do teste de desempenho realizados no sistema TechOS.

O objetivo é avaliar aspectos relacionados à qualidade, confiabilidade e desempenho da API, identificando oportunidades de melhoria no software.

## 2. AMBIENTE AVALIADO

| Parâmetro | Especificação |
|---|---|
| Sistema operacional | Windows |
| Terminal | Windows PowerShell |
| Node.js | 24.16.0 |
| Banco de dados | MySQL — XAMPP |
| Backend | Node.js e Express |
| Testes automatizados | Node.js Test Runner |
| Teste de carga | Autocannon |
| Ambiente de execução | Local |

**Versão/commit avaliado:** branch main. Hash específico do commit da execução não registrado.

## 3. TESTES AUTOMATIZADOS

Os testes automatizados foram executados utilizando o Node.js Test Runner.

**Comando executado:**

`node --test --experimental-test-coverage`

### 3.1 Resultados da execução

| Indicador | Resultado |
|---|---:|
| Total de testes | 4 |
| Testes aprovados | 4 |
| Testes reprovados | 0 |
| Testes cancelados | 0 |
| Testes ignorados | 0 |
| Tempo total de execução | 620,14 ms |

### 3.2 Casos de teste realizados

| Teste | Resultado |
|---|---|
| Login com credenciais válidas e geração de JWT | Aprovado |
| Login com credenciais inválidas | Aprovado |
| Bloqueio de rota protegida sem token JWT | Aprovado |
| Criação e listagem de Ordem de Serviço | Aprovado |

**Resultado:** todos os quatro testes automatizados foram aprovados.

## 4. ANÁLISE DE COBERTURA DE CÓDIGO

A análise de cobertura foi realizada pelo próprio mecanismo de testes do Node.js, utilizando a opção `--experimental-test-coverage`.

### 4.1 Resultados gerais

| Métrica | Cobertura obtida |
|---|---:|
| Cobertura de linhas | 73,07% |
| Cobertura de ramificações | 63,51% |
| Cobertura de funções | 34,78% |

### 4.2 Análise dos resultados

A cobertura de linhas alcançou 73,07%, demonstrando que boa parte do código-fonte foi executada durante os testes.

A cobertura de ramificações foi de 63,51%, indicando que algumas condições e caminhos alternativos ainda precisam de testes adicionais.

A cobertura de funções atingiu 34,78%, revelando oportunidades de ampliação da suíte de testes, principalmente nos repositórios, modelos e operações dos controladores.

### 4.3 Pontos identificados para melhoria

- Ampliar os testes dos métodos de cadastro, atualização e exclusão.
- Criar testes adicionais para os repositórios de acesso ao MySQL.
- Verificar cenários de erros e dados inválidos.
- Aumentar a cobertura das funções dos controladores.
- Testar situações alternativas de autenticação e autorização.

## 5. TESTE DE CARGA — RNF01

O teste de desempenho foi realizado utilizando a ferramenta Autocannon, simulando requisições simultâneas ao endpoint de disponibilidade da API.

**Ferramenta:** Autocannon  
**Endpoint testado:** GET /api/health

**Comando executado:**

`npx autocannon -c 20 -d 5 http://localhost:3000/api/health`

### 5.1 Configuração do teste

| Parâmetro | Configuração |
|---|---|
| Concorrência | 20 conexões simultâneas |
| Duração configurada | 5 segundos |
| Duração medida | 5,03 segundos |
| Endpoint | /api/health |
| Ambiente | Local |

### 5.2 Resultados reais

| Métrica | Resultado real |
|---|---:|
| Concorrência | 20 conexões simultâneas |
| Duração | 5,03 segundos |
| Latência média | 0,77 ms |
| p95 | Não disponibilizado nesta execução |
| Requisições/segundo | 15.935,2 req/s |

### 5.3 Métricas complementares

| Métrica | Resultado |
|---|---:|
| Total de requisições | Aproximadamente 80.000 |
| Latência máxima | 65 ms |
| Percentil 97,5 | 3 ms |
| Percentil 99 | 4 ms |
| Desvio padrão da latência | 1,38 ms |
| Volume de dados recebidos | 77,1 MB |

### 5.4 Análise de desempenho

Durante o teste, a API apresentou latência média de 0,77 milissegundos, processando aproximadamente 15.935 requisições por segundo.

O resultado indica boa capacidade de resposta do endpoint de disponibilidade no ambiente local utilizado.

Entretanto, o teste foi realizado com 20 conexões simultâneas e exclusivamente no endpoint `/api/health`. Portanto, não representa uma avaliação completa de todos os módulos da aplicação e não comprova integralmente o requisito RNF01, que prevê 50 requisições simultâneas.

O percentil 95 não foi apresentado na saída original do Autocannon e, por isso, não foi estimado.

## 6. FERRAMENTAS UTILIZADAS

| Ferramenta | Finalidade |
|---|---|
| Node.js Test Runner | Execução dos testes automatizados |
| Autocannon | Simulação de requisições simultâneas |
| Visual Studio Code | Ambiente de desenvolvimento |
| Git e GitHub | Versionamento e armazenamento do projeto |
| GitHub Actions | Integração contínua e execução automática dos testes |
| MySQL Workbench | Gerenciamento do banco de dados |

## 7. INTEGRAÇÃO CONTÍNUA — CI

O projeto possui uma pipeline de Integração Contínua configurada por meio do GitHub Actions.

O arquivo responsável pela automação é:

`.github/workflows/ci.yml`

A pipeline está configurada para ser executada automaticamente em eventos de push e pull request.

As etapas incluem:

1. Obtenção do código-fonte do repositório.
2. Configuração do ambiente Node.js.
3. Instalação das dependências.
4. Execução dos testes automatizados.

A execução da pipeline foi verificada no GitHub Actions e apresentou resultado aprovado (Success).

## 8. LIMITAÇÕES E OPORTUNIDADES DE MELHORIA

Durante a avaliação foram identificados pontos que podem ser aprimorados:

- Aumentar a cobertura de funções e ramificações.
- Ampliar os testes dos módulos de persistência e controladores.
- Realizar testes de carga com 50 conexões simultâneas.
- Avaliar o desempenho dos endpoints que consultam o banco MySQL.
- Executar auditoria de acessibilidade pelo Google Lighthouse.
- Realizar testes adicionais em ambiente de produção após eventual hospedagem.

A auditoria Lighthouse e a publicação em hospedagem HTTPS não foram realizadas nesta etapa.

## 9. CONCLUSÃO

Os testes realizados demonstraram resultados positivos para o funcionamento da API do TechOS.

A suíte automatizada apresentou quatro testes aprovados e nenhuma falha. A análise de cobertura identificou 73,07% de cobertura de linhas, 63,51% de ramificações e 34,78% de funções.

No teste de carga, o endpoint de disponibilidade apresentou latência média de 0,77 ms e aproximadamente 15.935 requisições por segundo, considerando 20 conexões simultâneas no ambiente local.

A integração contínua também foi executada com sucesso no GitHub Actions, contribuindo para o acompanhamento da qualidade do código durante o desenvolvimento.

Conclui-se que o TechOS apresenta uma base funcional e testada, embora ainda existam oportunidades de melhoria na cobertura de testes, na acessibilidade e na validação de desempenho dos demais endpoints.

---

**Responsável pelo desenvolvimento:** José Elivelton  
**Instituição:** SENAI PE — Unidade Belo Jardim  
**Docente Responsável:** Ryan Oliveira