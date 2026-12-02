# Relatório de qualidade — TechOS

## Ambiente avaliado
- Data da execução: **[preencher após executar]**
- Node.js / MySQL / sistema operacional: **[preencher]**
- Versão/commit do projeto: **[preencher]**

## Testes automatizados
Comando: `npm test`

Resultado observado: **[preencher com o resultado real do terminal]**

## Teste de carga — RNF01
Comando sugerido após iniciar a aplicação e autenticar um endpoint de teste: `npx autocannon -c 20 -d 5 http://localhost:3000/api/health`

| Métrica | Resultado real |
|---|---|
| Concorrência | [preencher] |
| Duração | [preencher] |
| Latência média | [preencher] ms |
| p95 | [preencher] ms |
| Requisições/segundo | [preencher] |

## Cobertura
Executar `node --test --experimental-test-coverage` e transcrever os percentuais apresentados pelo Node.js.

## Conclusão e melhorias
[Descrever gargalos observados, correções realizadas e nova medição.]

> Os campos permanecem em aberto para evitar inventar medições. O relatório só deve ser marcado como concluído depois da execução no ambiente real.

---

# COMPLEMENTO — RESULTADOS DOS TESTES DE QUALIDADE

**Aluno:** José Elivelton  
**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Data:** 02/12/2026

## 1. Testes automatizados

Ferramenta: Node.js Test Runner.

Comando utilizado: `node --test --experimental-test-coverage`

- Total de testes: 4.
- Aprovados: 4.
- Reprovados: 0.

## 2. Cobertura de código

| Métrica | Resultado |
|---|---:|
| Cobertura de linhas | 73,07% |
| Cobertura de ramificações | 63,51% |
| Cobertura de funções | 34,78% |

A análise identificou partes do sistema que ainda não possuem cobertura suficiente, especialmente operações de persistência, funções dos repositórios e alguns caminhos dos controllers.

Recomenda-se ampliar os testes automatizados para aumentar a cobertura.

## 3. Teste de desempenho

Ferramenta: Autocannon.

Endpoint testado: GET /api/health

Configuração:
- 20 conexões simultâneas.
- Duração de 5 segundos.

Resultados:
- Aproximadamente 80.000 requisições em 5,03 segundos.
- Média de 15.935,2 requisições por segundo.
- Latência média de 0,77 ms.
- Latência máxima de 65 ms.
- Latência no percentil 99 de 4 ms.

## 4. Análise dos resultados

O teste automatizado apresentou aprovação nos quatro casos executados.

O teste de desempenho demonstrou baixa latência no endpoint de disponibilidade da API durante a execução local.

A cobertura de linhas foi de 73,07%, enquanto a cobertura de funções foi de 34,78%, indicando a necessidade de ampliar a suíte de testes.

Os resultados são referentes ao ambiente local e ao endpoint de saúde. Não representam uma medição completa de todos os módulos ou do ambiente de produção.

## 5. Conclusão

O TechOS apresentou resultados positivos na primeira avaliação automatizada de qualidade e desempenho.

Foram identificadas oportunidades de melhoria na cobertura de testes, que poderão ser trabalhadas em futuras versões do sistema.

**Responsável pelo projeto: José Elivelton.**
