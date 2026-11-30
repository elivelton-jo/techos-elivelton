# Checklist de entregas no GitHub e Google Classroom

Este ZIP contém os arquivos técnicos, mas não cria contas, repositórios, Issues, Projects, Milestones, Releases ou entregas no Classroom em seu nome.

## GitHub — configuração inicial
1. Crie um repositório público chamado `techos-seu-nome`.
2. Extraia o ZIP e abra a pasta no VS Code.
3. No terminal da pasta, execute:
   ```bash
   git init
   git add .
   git commit -m "feat: estrutura inicial do projeto TechOS"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/techos-seu-nome.git
   git push -u origin main
   ```
4. Crie Issues para as seis histórias indicadas no arquivo `USER_STORIES.md`.
5. Crie Milestones Sprint 1 a Sprint 4 e um GitHub Project com colunas Backlog, To Do, In Progress, Validation e Done.
6. Publique Releases `v1.0-concepcao`, `v2.0-estrutura`, `v3.0-integracao` e `v4.0-final` ao concluir e validar cada bloco.
7. Confira a aba Actions e registre a execução verde da pipeline.

## Google Classroom
Publique o link do repositório e as evidências solicitadas na atividade correspondente. A entrega final deve incluir a Release final e a URL de produção quando o deploy tiver sido realizado.
