# RELATÓRIO DE AUDITORIA DE SEGURANÇA — TECHOS

**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Projeto:** TechOS — Gestão de Ordens de Serviço

## 1. Objetivo

Documentar a verificação dos mecanismos de segurança implementados no sistema TechOS, especialmente autenticação, proteção de senhas e controle de acesso.

## 2. Tecnologias verificadas

- bcryptjs 2.4.3
- jsonwebtoken 9.0.3
- dotenv 16.6.1
- MySQL
- Express.js

## 3. Verificações realizadas

### 3.1 Proteção de senhas

Foi identificada a utilização de bcryptjs para geração de hashes de senhas, com custo 10, conforme implementação do script scripts/seed.js.

O login utiliza bcrypt.compare() para verificar as credenciais, sem comparar ou armazenar senhas em texto puro.

### 3.2 Encapsulamento de informações sensíveis

O modelo Usuario utiliza o atributo privado #senhaHash.

O método toJSON() retorna somente os dados públicos do usuário, sem expor o hash da senha.

### 3.3 Autenticação JWT

O AuthController utiliza jwt.sign() para gerar tokens de autenticação.

A validade padrão configurada é de 8 horas, podendo ser ajustada por variável de ambiente.

### 3.4 Proteção de rotas

O middleware authMiddleware exige o esquema Bearer no cabeçalho Authorization.

Tokens inválidos ou expirados são rejeitados com HTTP 401.

O sistema também possui mecanismo de autorização por perfil, por meio da função authorize().

### 3.5 Proteção das consultas ao banco

O UsuarioRepository utiliza consultas parametrizadas por meio de placeholders, reduzindo o risco de SQL Injection.

### 3.6 Proteções adicionais

Foram identificados:
- Helmet para cabeçalhos de segurança HTTP.
- CORS com configuração de origem.
- Limitação de requisições na rota de login.
- Limite de tamanho para requisições JSON.
- Variável JWT_SECRET obtida do ambiente.

## 4. Testes automatizados

A suíte de testes anteriormente executada apresentou:

- Total: 4 testes.
- Aprovados: 4.
- Reprovados: 0.

Foram verificados login válido, login inválido, bloqueio de rota sem token e criação e listagem de Ordens de Serviço.

## 5. Recomendações

- Substituir a credencial fixa de demonstração antes da publicação.
- Utilizar uma chave JWT exclusiva e forte em produção.
- Manter o arquivo .env fora do GitHub.
- Utilizar HTTPS no ambiente de produção.
- Realizar novas auditorias e testes de segurança antes do deploy.

## 6. Conclusão

A inspeção do código-fonte identificou mecanismos de proteção de senhas com bcrypt, autenticação JWT, encapsulamento de informações sensíveis e consultas parametrizadas ao banco de dados.

Os quatro testes automatizados anteriormente executados foram aprovados.

A auditoria realizada é uma verificação do código e dos testes disponíveis, não uma certificação completa de segurança ou um teste de invasão.
