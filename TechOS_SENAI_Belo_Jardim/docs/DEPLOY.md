# Guia de publicação (deploy)

O pacote está preparado para execução local. A aplicação ainda não foi publicada em nuvem. Para concluir a atividade de deploy:

1. Escolha uma hospedagem compatível com Node.js 20+ e um serviço MySQL gerenciado.
2. Crie o banco e execute `docs/schema.sql`.
3. Configure no painel de hospedagem `APP_PORT` (quando exigido), `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`, `JWT_SECRET` e `CORS_ORIGIN`.
4. Configure o comando de instalação `npm install` e o comando de inicialização `npm start`.
5. Faça o deploy a partir do repositório GitHub e habilite HTTPS.
6. Atualize `servers` em `docs/openapi.yaml` com a URL real da API.
7. Teste login, cadastro e consulta no ambiente de produção.
8. Não use a senha de demonstração em produção; crie usuário e senha novos.

A URL de produção, prints de deploy e evidências devem ser adicionados ao README somente depois de uma publicação real.
