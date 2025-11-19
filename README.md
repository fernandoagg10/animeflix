# AnimeFlix - Plataforma de Streaming de Animes

Uma plataforma moderna de streaming de animes com catálogo completo, sistema de autenticação de usuários, e integração com WhatsApp para vendas.

## 🎯 Características

- **Catálogo Completo**: Navegue por uma ampla seleção de animes
- **Sistema de Autenticação**: Registre-se e faça login para acessar recursos exclusivos
- **Favoritos**: Adicione seus animes favoritos à sua lista pessoal
- **Player de Vídeos**: Assista aos episódios diretamente na plataforma
- **Integração WhatsApp**: Entre em contato conosco facilmente via WhatsApp
- **Design Moderno**: Interface intuitiva e responsiva

## 🚀 Como Começar

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd animeflix
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Inicie o servidor backend:
```bash
npm run server
```

5. Em outro terminal, inicie o servidor de desenvolvimento:
```bash
npm run dev
```

6. Abra seu navegador e acesse:
```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
animeflix/
├── src/
│   ├── components/        # Componentes React
│   ├── pages/            # Páginas da aplicação
│   ├── styles/           # Estilos globais
│   ├── App.jsx           # Componente principal
│   └── main.jsx          # Entrada da aplicação
├── server/
│   └── server.js         # Servidor Express
├── db/
│   └── init.js           # Inicialização do banco de dados
├── public/               # Arquivos estáticos
├── package.json          # Dependências do projeto
├── vite.config.js        # Configuração do Vite
└── README.md             # Este arquivo
```

## 🔧 Configuração do Banco de Dados

O projeto usa SQLite3. O banco de dados é inicializado automaticamente ao iniciar o servidor.

### Tabelas

- **users**: Armazena informações dos usuários
- **animes**: Catálogo de animes disponíveis
- **favorites**: Animes favoritos dos usuários

## 🔐 Autenticação

A autenticação é feita usando JWT (JSON Web Tokens). Os tokens são armazenados no localStorage do navegador.

### Endpoints de Autenticação

- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

## 📺 Endpoints de Animes

- `GET /api/animes` - Listar todos os animes
- `GET /api/animes/:id` - Obter detalhes de um anime

## ❤️ Endpoints de Favoritos

- `GET /api/favorites` - Listar favoritos do usuário (requer autenticação)
- `POST /api/favorites/:animeId` - Adicionar anime aos favoritos (requer autenticação)
- `DELETE /api/favorites/:animeId` - Remover anime dos favoritos (requer autenticação)

## 📱 Integração WhatsApp

Clique no botão "Fale Conosco no WhatsApp" para entrar em contato direto via WhatsApp.

## 🎨 Customização

### Cores

As cores principais podem ser customizadas no arquivo `src/index.css`:

```css
:root {
  --primary-color: #00d4ff;
  --secondary-color: #1a1a2e;
  --dark-bg: #0f0f1e;
}
```

### Adicionar Novos Animes

Para adicionar novos animes, edite o arquivo `server/server.js` e adicione novos registros na função `initDatabase()`.

## 🚢 Deploy

Para fazer build da aplicação:

```bash
npm run build
```

Os arquivos compilados estarão em `dist/`.

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📞 Suporte

Para suporte, entre em contato via WhatsApp através da plataforma.

---

Desenvolvido com ❤️ para fãs de anime
