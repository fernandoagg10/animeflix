# Guia de Deploy - AnimeFlix

## 🚀 Deploy Completo e Gratuito

Este guia mostra como fazer deploy da AnimeFlix com:
- **Frontend**: Netlify (gratuito)
- **Backend**: Render (gratuito)

---

## 📋 Pré-requisitos

1. **Conta GitHub** (gratuita) - https://github.com/signup
2. **Conta Netlify** (gratuita) - https://app.netlify.com/signup
3. **Conta Render** (gratuita) - https://dashboard.render.com/register

---

## 🔧 Passo 1: Preparar o Repositório GitHub

### 1.1 Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `animeflix`
3. Descrição: `Plataforma de streaming de animes`
4. Escolha **Public** (para Netlify conseguir acessar)
5. Clique em **Create repository**

### 1.2 Fazer Push do Código

No seu computador, abra o Terminal e execute:

```bash
cd /home/ubuntu/animeflix

# Adicionar repositório remoto
git remote add origin https://github.com/SEU_USUARIO/animeflix.git

# Renomear branch para main (opcional)
git branch -M main

# Fazer push do código
git push -u origin main
```

**Substitua `SEU_USUARIO` pelo seu usuário do GitHub**

---

## 🌐 Passo 2: Deploy do Backend no Render

### 2.1 Criar Serviço no Render

1. Acesse https://dashboard.render.com
2. Clique em **New +** → **Web Service**
3. Escolha **Deploy an existing Git repository**
4. Conecte sua conta GitHub
5. Selecione o repositório `animeflix`

### 2.2 Configurar o Serviço

Preencha os seguintes campos:

| Campo | Valor |
|-------|-------|
| **Name** | `animeflix-backend` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node server/server.js` |
| **Plan** | `Free` |

### 2.3 Adicionar Variáveis de Ambiente

Clique em **Environment** e adicione:

```
NODE_ENV = production
PORT = 10000
JWT_SECRET = seu-secret-key-super-seguro-aqui
```

### 2.4 Deploy

Clique em **Create Web Service**

⏳ Aguarde 2-3 minutos para o deploy terminar.

Você receberá uma URL como: `https://animeflix-backend.onrender.com`

**Salve esta URL!** Você precisará dela no próximo passo.

---

## 🎨 Passo 3: Deploy do Frontend no Netlify

### 3.1 Conectar ao Netlify

1. Acesse https://app.netlify.com
2. Clique em **Add new site** → **Import an existing project**
3. Escolha **GitHub**
4. Autorize o Netlify a acessar seu GitHub
5. Selecione o repositório `animeflix`

### 3.2 Configurar Build

Na página de configuração, preencha:

| Campo | Valor |
|-------|-------|
| **Build command** | `npm run build` |
| **Publish directory** | `dist` |

### 3.3 Adicionar Variáveis de Ambiente

Antes de fazer deploy, clique em **Site settings** → **Build & deploy** → **Environment**

Adicione:
```
VITE_API_URL = https://animeflix-backend.onrender.com
```

### 3.4 Deploy

Clique em **Deploy site**

⏳ Aguarde 2-3 minutos para o deploy terminar.

Você receberá uma URL como: `https://animeflix-xxxxx.netlify.app`

---

## ✅ Verificar se Tudo Está Funcionando

### 1. Testar Backend

Acesse: `https://animeflix-backend.onrender.com/api/health`

Você deve ver:
```json
{"status": "Servidor AnimeFlix está rodando!"}
```

### 2. Testar Frontend

Acesse: `https://animeflix-xxxxx.netlify.app`

Você deve ver o catálogo de animes carregado!

### 3. Testar Funcionalidades

1. Registre uma conta
2. Faça login
3. Clique em um anime
4. Adicione aos favoritos
5. Teste o botão WhatsApp

---

## 🎯 Próximos Passos

Agora que você tem o site online:

1. **Configurar WhatsApp Business** (seguindo WHATSAPP_STRATEGY.md)
2. **Criar página Facebook** (seguindo META_ADS_GUIDE.md)
3. **Criar vídeo de anúncio** (usando IA)
4. **Lançar primeira campanha** de anúncios
5. **Monitorar métricas** (usando METRICS_DASHBOARD.md)

---

## 🔧 Troubleshooting

### Frontend não consegue conectar ao Backend

**Solução:**
1. Verifique se a variável `VITE_API_URL` está correta no Netlify
2. Verifique se o backend está rodando no Render
3. Limpe o cache do navegador (Ctrl+Shift+Delete)

### Backend diz que banco de dados não existe

**Solução:**
1. O banco de dados é criado automaticamente na primeira execução
2. Aguarde 1-2 minutos após o deploy
3. Atualize a página

### Erro 502 Bad Gateway no Render

**Solução:**
1. Aguarde 3-5 minutos (o Render está iniciando)
2. Verifique se o `Start Command` está correto
3. Verifique os logs no Render

---

## 📊 Monitorar Deployments

### Netlify
- Acesse https://app.netlify.com
- Clique no seu site
- Veja os logs em **Deploys**

### Render
- Acesse https://dashboard.render.com
- Clique no seu serviço
- Veja os logs em **Logs**

---

## 🚀 Atualizar o Código

Quando você fizer mudanças no código:

1. Faça as alterações localmente
2. Commit e push para GitHub:
   ```bash
   git add .
   git commit -m "Descrição da mudança"
   git push
   ```
3. Netlify e Render fazem deploy automaticamente!

---

## 💡 Dicas

- **Domínio customizado**: Você pode conectar um domínio próprio no Netlify
- **SSL/HTTPS**: Ambas as plataformas fornecem SSL grátis
- **Limites gratuitos**: Render coloca o serviço em sleep após 15 min de inatividade (acordará quando acessar)

---

## 📞 Suporte

- **Netlify Help**: https://docs.netlify.com
- **Render Docs**: https://render.com/docs
- **GitHub Docs**: https://docs.github.com

---

**Parabéns! Seu site está online! 🎉**

Próximo passo: Criar anúncios e começar a vender!
