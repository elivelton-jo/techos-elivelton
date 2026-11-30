# Matriz de decisão da stack — TechOS

## Comparação
| Critério | Node.js + Express | PHP 8 + XAMPP |
|---|---|---|
| Linguagem no servidor | JavaScript, a mesma linguagem do frontend | PHP, linguagem própria do backend |
| Pacotes | NPM | Composer |
| Execução | Processo Node com Event Loop e I/O assíncrono | Modelo request/response normalmente integrado ao Apache |
| JSON e REST | Integração direta com objetos JavaScript e Express | Suporte nativo a JSON e bibliotecas REST |
| MySQL | `mysql2` com pool e prepared statements | PDO com prepared statements ou MySQLi |
| Adequação ao projeto | Facilita reaproveitar JavaScript e estruturar API REST | Boa integração com ambiente XAMPP e hospedagem PHP |

## Stack escolhida
**Node.js 20+ + Express + mysql2 + bcryptjs + jsonwebtoken + HTML5/CSS3/JavaScript + MySQL.**

A escolha reduz a troca de linguagem entre cliente e servidor, atende à arquitetura API REST/JSON prevista no projeto e permite executar I/O de banco de forma assíncrona. O XAMPP pode ser usado para fornecer o serviço MySQL local; o backend da aplicação é executado pelo Node.js.

## Relação com os RNFs
- RNF01: modelo assíncrono e pool de conexões contribuem para lidar com concorrência; o alvo de latência precisa ser medido.
- RNF02/RNF03: bcryptjs e jsonwebtoken implementam hash de senha e autenticação JWT.
- RNF07: Express permite separar rotas, controllers, repositories e middlewares.
- RNF08: configuração via `.env` mantém o projeto portátil entre ambientes.
