# Dossiê de Concepção — Bloco 1 / Sprint 1

**Projeto:** TechOS — Sistema de Gestão de Ordens de Serviço da TechServices  
**Unidade:** Desenvolvimento de Sistemas — SENAI Belo Jardim  
**Docente:** Ryan Oliveira  
**Modalidade:** Individual — Trilha Autônoma Orientada a Entregas (PBL)

## 1. Contextualização
O TechOS é uma aplicação web para organizar clientes, equipamentos e ordens de serviço de uma empresa de assistência técnica. O sistema centraliza abertura e acompanhamento de atendimentos, reduz registros dispersos e oferece uma visão resumida da operação.

## 2. Arquitetura
A solução utiliza três camadas: interface web em HTML/CSS/JavaScript; API de aplicação Node.js/Express, responsável por autenticação, validação e regras; e persistência relacional MySQL. A comunicação entre navegador e API ocorre por HTTP/JSON. O backend conversa com MySQL pela porta configurada no ambiente (padrão 3306).

## 3. Qualidade e requisitos
Os requisitos não funcionais estão em `RNF.md`, incluindo desempenho, segurança, acessibilidade, compatibilidade, confiabilidade, manutenibilidade e portabilidade. Métricas de desempenho e auditoria Lighthouse devem ser medidas no ambiente de execução antes da entrega final.

## 4. Gestão ágil
O backlog foi dividido em histórias de usuário e estimado pela escala Fibonacci em `ESTIMATIVAS.md`. Recomenda-se manter um quadro Kanban com Backlog, To Do, In Progress (WIP 2), Validation e Done.

## 5. Stack
A stack selecionada é Node.js 20+, Express, MySQL, HTML5, CSS3 e JavaScript. A justificativa comparativa com PHP/XAMPP está em `STACK_TECNOLOGICA.md`.

## 6. Evidências e validação
Este dossiê é a base documental do Bloco 1. Para concluir a Sprint 1, o estudante ainda deve criar o repositório público, registrar as Issues, Milestones e o quadro no GitHub, anexar as evidências reais e publicar a Release `v1.0-concepcao`.
