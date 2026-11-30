# Relatório de Testes Automatizados — TechOS

**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Projeto:** TechOS

## 1. Objetivo

Registrar os resultados da execução dos testes automatizados da API do TechOS.

## 2. Ambiente de testes

- Node.js 24.16.0
- Node.js Test Runner
- Comando executado: `npm.cmd test`

## 3. Casos de teste

| Teste | Resultado |
|---|---|
| Login com credenciais válidas e geração de JWT | Aprovado |
| Login com credenciais inválidas | Aprovado |
| Bloqueio de rota privada sem token JWT | Aprovado |
| Criação e listagem de Ordens de Serviço | Aprovado |

## 4. Resultado da execução

- Total de testes: 4
- Testes aprovados: 4
- Testes reprovados: 0
- Testes ignorados: 0

## 5. Conclusão

A execução da suíte de testes foi concluída com sucesso. Todos os quatro casos de teste apresentados foram aprovados, demonstrando o funcionamento dos comportamentos da API avaliados nesta etapa.
