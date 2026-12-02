![TechOS CI](https://github.com/elivelton-jo/techos-elivelton/actions/workflows/ci.yml/badge.svg?branch=main)

# TechOS — Gestão de Ordens de Serviço

Sistema web acadêmico para gerenciamento de clientes, equipamentos e ordens de serviço da TechServices.

## Identificação acadêmica

- **Aluno:** José Elivelton
- **Instituição:** SENAI PE — Unidade Belo Jardim
- **Curso:** Técnico em Desenvolvimento de Sistemas
- **Docente responsável:** Ryan Oliveira
- **Unidade Curricular:** Desenvolvimento de Sistemas — Projeto TechOS

**Repositório:** [elivelton-jo/techos-elivelton](https://github.com/elivelton-jo/techos-elivelton)

## Sobre o projeto

O TechOS é uma aplicação cliente-servidor composta por uma interface web, uma API REST em Node.js/Express e um banco de dados relacional MySQL. O sistema foi desenvolvido como projeto acadêmico individual, com organização inspirada na arquitetura MVC.

## Funcionalidades

- Autenticação de usuários com senha verificada por bcrypt e emissão de token JWT.
- Dashboard com indicadores de ordens de serviço, clientes e atendimentos recentes.
- Cadastro, consulta, atualização e exclusão de clientes.
- Cadastro, listagem, atualização e exclusão de equipamentos vinculados a clientes.
- Abertura, consulta, listagem, filtragem por status, atualização e exclusão de ordens de serviço.
- Validação do vínculo entre cliente e equipamento na abertura de uma ordem.
- Proteção das rotas privadas por JWT.
- Respostas JSON padronizadas e consultas SQL parametrizadas.
- Interface web para login, dashboard e gerenciamento dos registros.
- Documentação OpenAPI e interface Swagger UI.

## Tecnologias

- Node.js 20 ou superior
- Express 4
- JavaScript
- HTML5 e CSS3
- MySQL 8 ou compatível
- mysql2
- bcryptjs
- jsonwebtoken
- dotenv
- Helmet e CORS
- Swagger UI Express e YAML
- Git, GitHub e GitHub Actions

## Estrutura do repositório

O repositório Git contém a aplicação dentro da pasta `TechOS_SENAI_Belo_Jardim`. A pipeline do GitHub Actions fica na raiz do repositório.

```text
techos-elivelton/
├── .github/
│   └── workflows/
│       └── ci.yml
├── README.md
└── TechOS_SENAI_Belo_Jardim/
    ├── .env.example
    ├── package.json
    ├── package-lock.json
    ├── docs/
    ├── scripts/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── factories/
    │   ├── middlewares/
    │   ├── models/
    │   ├── patterns/
    │   ├── repositories/
    │   ├── routes/
    │   ├── utils/
    │   └── views/
    └── tests/
```

## Requisitos para execução local

- Node.js 20 ou superior e npm.
- MySQL 8 ou compatível. O MySQL do XAMPP pode ser utilizado.
- Visual Studio Code (recomendado).
- MySQL Workbench ou phpMyAdmin para executar o script SQL.

## Instalação e execução no Windows PowerShell

Execute os comandos abaixo no terminal aberto nesta pasta (a pasta que contém `package.json`). Se você estiver na raiz externa do repositório, entre primeiro em `TechOS_SENAI_Belo_Jardim`.

### 1. Preparar o banco de dados

1. Inicie o serviço MySQL no XAMPP.
2. Abra o MySQL Workbench ou phpMyAdmin.
3. Execute o arquivo `docs/schema.sql` para criar o banco `techos_db` e suas tabelas.

### 2. Configurar o ambiente

Instale as dependências:

```powershell
npm install
```

Crie o arquivo de ambiente a partir do modelo:

```powershell
Copy-Item .env.example .env
```

Edite o `.env` com os dados da sua instalação MySQL. Para uma instalação local padrão do XAMPP, os valores geralmente são:

```env
APP_PORT=3000
NODE_ENV=development
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=techos_db
DB_USER=root
DB_PASS=
JWT_SECRET=defina_uma_chave_aleatoria_forte_com_no_minimo_32_caracteres
JWT_EXPIRES_IN=8h
CORS_ORIGIN=http://localhost:3000
```

Ajuste `DB_PASS` caso o usuário MySQL tenha senha. **Nunca envie o arquivo `.env` ao GitHub.**

### 3. Criar dados de demonstração

```powershell
npm run db:seed
```

O script cria os registros de demonstração quando ainda não existem.

**Credenciais locais de demonstração:** `admin@techos.local` / `TechOS@2026!`.

Essa senha é apenas para demonstração local. Troque-a antes de qualquer uso real. O script de seed não redefine a senha de uma conta administradora já existente.

### 4. Iniciar a aplicação

```powershell
npm run dev
```

Acesse a aplicação em <http://localhost:3000>.

Para iniciar sem modo de observação, utilize:

```powershell
npm start
```

## Documentação da API

A especificação OpenAPI está em `docs/openapi.yaml`. Com o servidor local em execução, a interface Swagger UI fica disponível em:

<http://localhost:3000/api-docs>

A API utiliza o envelope JSON padronizado com os campos `sucesso`, `dados` e `mensagem`.

### Endpoints principais

| Método | Endpoint | Descrição | Autenticação |
|---|---|---|---|
| GET | `/api/health` | Verifica disponibilidade | Não |
| POST | `/api/auth/login` | Autentica e retorna JWT | Não |
| GET | `/api/auth/me` | Retorna usuário autenticado | JWT |
| GET | `/api/dashboard` | Retorna indicadores | JWT |
| GET, POST | `/api/clientes` | Lista e cadastra clientes | JWT |
| GET, PUT, DELETE | `/api/clientes/{id}` | Consulta, atualiza e remove cliente | JWT |
| GET, POST | `/api/equipamentos` | Lista e cadastra equipamentos | JWT |
| PUT, DELETE | `/api/equipamentos/{id}` | Atualiza e remove equipamento | JWT |
| GET, POST | `/api/os` | Lista e abre ordens de serviço | JWT |
| GET, PUT, DELETE | `/api/os/{id}` | Consulta, atualiza e remove OS | JWT |

## Testes e qualidade

Execute os testes automatizados:

```powershell
npm test
```

A suíte executada durante o desenvolvimento apresentou **4 testes aprovados e 0 falhas**.

Para gerar o relatório de cobertura com o Node.js:

```powershell
node --test --experimental-test-coverage
```

Na execução registrada durante o desenvolvimento, foram observadas as seguintes métricas:

| Métrica | Resultado registrado |
|---|---:|
| Cobertura de linhas | 73,07% |
| Cobertura de ramificações | 63,51% |
| Cobertura de funções | 34,78% |

Foi realizado também um teste local do endpoint `GET /api/health` com Autocannon, usando 20 conexões por 5 segundos. Na execução registrada: aproximadamente 80.000 requisições em 5,03 segundos, média de 15.935,2 requisições por segundo, latência média de 0,77 ms e máxima de 65 ms. Esses números representam somente aquela execução local do endpoint de saúde; não são garantia de desempenho dos demais endpoints nem de produção.

## Integração Contínua

O workflow `TechOS CI Pipeline` está configurado em `.github/workflows/ci.yml`, com execução em `push` e `pull_request`. A pipeline foi executada e confirmada com sucesso durante o desenvolvimento.

## Segurança e boas práticas

- Senhas verificadas com bcryptjs; o seed de demonstração gera hash com custo 10.
- JWT exigido nas rotas privadas.
- Segredo JWT obtido por variável de ambiente.
- Consultas ao MySQL parametrizadas.
- Helmet, CORS e limitação de requisições na rota de login.
- `.env` deve permanecer fora do versionamento.
- Para uso em produção, utilizar HTTPS, segredo JWT forte e exclusivo, credenciais de banco restritas e CORS limitado ao domínio autorizado.
- A interface utiliza `localStorage` para o token; para produção, recomenda-se avaliar cookies `HttpOnly`, `Secure` e `SameSite` e proteção CSRF adequada.

## Documentação e artefatos

Os principais arquivos de documentação estão em `docs/`, incluindo:

- `RNF.md` e `STACK_TECNOLOGICA.md` — requisitos e tecnologias.
- `Dossie_Bloco1.md`, `ESTIMATIVAS.md` e `DEV_CHARTER.md` — documentação de concepção e planejamento.
- `architecture-techos.png` e `der-techos.png` — diagramas de arquitetura e dados.
- `schema.sql` e `seed.sql` — estrutura e dados demonstrativos do banco.
- `openapi.yaml` e `techosapi.postman_collection.json` — documentação e coleção da API.
- `RELATORIO_TESTES.md`, `RELATORIO_SEGURANCA.md`, `RELATORIO_QUALIDADE.md` e `RELATORIO_VALIDACAO_API.md` — registros de testes e verificações.
- `VALIDACAO_LOCAL.md` e `ROTEIRO_DEMO.md` — validação local e demonstração.
- `DEPLOY.md` — instruções para publicação.

## Situação da entrega acadêmica

- Aplicação executada e validada em ambiente local.
- Banco MySQL local e dados de demonstração preparados.
- Quatro testes automatizados aprovados na execução registrada.
- Swagger UI integrado ao backend.
- GitHub Actions executado com sucesso.
- Relatórios de testes, segurança, qualidade e validação documentados.
- **Deploy público com HTTPS não realizado.** A aplicação permanece documentada para execução local; portanto, não há URL de produção.
- **Auditoria Lighthouse não realizada nesta etapa.** Não há pontuação de acessibilidade ou boas práticas declarada como aprovada.

A conclusão do deploy HTTPS e da auditoria Lighthouse depende de execução e validação específicas; não são considerados concluídos neste repositório.

## Créditos acadêmicos

**Aluno:** José Elivelton  
**Instituição:** SENAI PE — Unidade Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente responsável:** Ryan Oliveira
