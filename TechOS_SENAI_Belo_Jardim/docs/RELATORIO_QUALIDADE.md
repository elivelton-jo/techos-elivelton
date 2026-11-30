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
