![TechOS CI](https://github.com/elivelton-jo/techos-senai-belo-jardim/actions/workflows/ci.yml/badge.svg?branch=main)
# TechOS — Gestão de Ordens de Serviço

Projeto acadêmico desenvolvido para a Unidade Curricular **Desenvolvimento de Sistemas — SENAI PE, Unidade Belo Jardim**.  
**Docente:** Ryan Oliveira  
**Stack:** Node.js 20+, Express, HTML5, CSS3, JavaScript e MySQL.

> Este repositório contém a aplicação e os artefatos técnicos iniciais. Para uma entrega acadêmica completa, ainda é necessário executar no seu ambiente, registrar as evidências reais, publicar no GitHub, validar CI, realizar deploy HTTPS e enviar o link no Google Classroom.

## Funcionalidades
- Login com senha protegida por bcrypt e token JWT com expiração configurável.
- Painel com indicadores de ordens e clientes.
- CRUD de clientes e equipamentos.
- Abertura, consulta, atualização de status e exclusão de ordens de serviço.
- Validação de vínculo entre cliente e equipamento.
- API REST com respostas JSON padronizadas e consultas SQL parametrizadas.
- Interface responsiva com páginas de login, dashboard, clientes, equipamentos e nova OS.

## Requisitos
- Node.js 20 ou superior e npm.
- MySQL 8.0+ (pode usar o serviço MySQL do XAMPP).
- VS Code recomendado.
- MySQL Workbench ou phpMyAdmin recomendado para importar o banco.

## Instalação local

### 1. Preparar o banco
1. Inicie o serviço **MySQL** no XAMPP (Apache não é necessário para esta versão Node.js).
2. Abra MySQL Workbench ou phpMyAdmin.
3. Execute o conteúdo de `docs/schema.sql`. O script cria o banco `techos_db` e as quatro tabelas.

### 2. Configurar variáveis
No terminal, na raiz do projeto:

```bash
npm install
```

Copie `.env.example` para `.env` (no Windows PowerShell: `Copy-Item .env.example .env`; no Prompt de Comando: `copy .env.example .env`) e ajuste usuário/senha do MySQL. Defina um `JWT_SECRET` longo e aleatório.

### 3. Criar dados de demonstração

```bash
npm run db:seed
```

O script cria usuário administrador e dados de exemplo caso ainda não existam.

**Acesso local de demonstração:** `admin@techos.local` / `TechOS@2026!`. Essa senha é exclusivamente didática/local. Troque-a antes de qualquer publicação ou uso real e não reutilize em outros serviços.

### 4. Iniciar aplicação

```bash
npm run dev
```

Acesse `http://localhost:3000`. Para iniciar sem modo de observação, use `npm start`.

## Testes

```bash
npm test
```

Os testes automatizados cobrem login válido, rejeição de credencial inválida, bloqueio de rota privada sem JWT e criação/listagem de OS. Eles usam repositórios simulados; a validação de banco real deve ser feita também no ambiente local.

## Endpoints principais
Todas as rotas abaixo, exceto health e login, exigem `Authorization: Bearer <token>`.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/health` | Verifica API |
| POST | `/api/auth/login` | Autentica e retorna JWT |
| GET | `/api/auth/me` | Usuário autenticado |
| GET | `/api/dashboard` | Indicadores |
| GET/POST | `/api/clientes` | Lista/cria clientes |
| GET/PUT/DELETE | `/api/clientes/:id` | Consulta/atualiza/remove cliente |
| GET/POST | `/api/equipamentos` | Lista/cria equipamentos |
| PUT/DELETE | `/api/equipamentos/:id` | Atualiza/remove equipamento |
| GET/POST | `/api/os` | Lista/cria ordens de serviço |
| GET/PUT/DELETE | `/api/os/:id` | Consulta/atualiza/remove OS |

Documentação OpenAPI: `docs/openapi.yaml`. Coleção Postman: `docs/techosapi.postman_collection.json`.

## Estrutura do projeto

```text
TechOS/
├── .github/workflows/ci.yml
├── docs/                 # requisitos, arquitetura, DER, SQL, API e relatórios
├── scripts/              # seed e reset de dados de demonstração
├── src/
│   ├── config/            # pool MySQL
│   ├── controllers/       # regras de requisição
│   ├── factories/         # Factory de OS
│   ├── middlewares/       # JWT e tratamento de erros
│   ├── models/            # entidades POO
│   ├── patterns/          # Singleton
│   ├── repositories/      # consultas parametrizadas
│   ├── routes/            # endpoints REST
│   └── views/             # frontend web
└── tests/                 # testes automatizados
```

## Segurança e boas práticas
- `.env` está no `.gitignore`; nunca publique credenciais.
- Senhas são armazenadas com bcrypt (custo 10 no seed).
- SQL é executado com parâmetros (`?`) por `mysql2`.
- JWT é obrigatório nas rotas privadas.
- Em produção, use HTTPS, segredo JWT exclusivo, senha de banco restrita e CORS limitado ao domínio real.
- Para produção, recomenda-se migrar o token do `localStorage` para cookie `HttpOnly`, `Secure` e `SameSite`, com estratégia CSRF adequada.

## Documentação e evidências
- `docs/RNF.md`: requisitos não funcionais mensuráveis.
- `docs/Dossie_Bloco1.md`: dossiê inicial da Sprint 1.
- `docs/STACK_TECNOLOGICA.md`: justificativa da stack.
- `docs/architecture-techos.png`: diagrama de arquitetura.
- `docs/der-techos.png`: diagrama entidade-relacionamento.
- `docs/RELATORIO_QUALIDADE.md`: modelo para registrar métricas reais.
- `docs/DEPLOY.md`: procedimento para publicar em nuvem.
- `docs/ENTREGAS_GITHUB.md`: roteiro de publicação e entrega.

## Limitações conhecidas / tarefas de finalização
1. Criar repositório GitHub público e enviar este conteúdo.
2. Criar Issues, Milestones e Project Kanban conforme o guia do SENAI.
3. Executar a suíte de testes e confirmar a pipeline GitHub Actions após o push.
4. Executar auditoria Lighthouse e anexar print real; não há pontuação fictícia incluída.
5. Medir carga/cobertura e preencher o relatório com dados observados.
6. Fazer deploy real com HTTPS, testar o sistema em produção e inserir a URL no topo deste README.
7. Criar Releases das quatro Sprints e submeter os links no Classroom.

## Créditos acadêmicos
SENAI PE — Unidade Belo Jardim  
Curso Técnico em Desenvolvimento de Sistemas  
Docente responsável: Ryan Oliveira
