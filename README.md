# 📱 Landing Page - iPhone Case

Landing page moderna para venda de capas de iPhone, desenvolvida com Next.js 14, React, TypeScript e Tailwind CSS.

## 🚀 Deploy

### Opção 1: Deploy Automático via GitHub (Recomendado)

Configure o GitHub Actions para fazer deploy automático na Hostinger:

1. **Configure os Secrets no GitHub:**
   - `HOSTINGER_FTP_HOST`
   - `HOSTINGER_FTP_USER`
   - `HOSTINGER_FTP_PASSWORD`

2. **Faça push:**
   ```bash
   git push origin master
   ```

3. **Pronto!** O deploy será feito automaticamente.

📖 **Guia completo:** `DEPLOY_GITHUB.md`  
⚡ **Guia rápido:** `DEPLOY_GITHUB_SIMPLES.md`

### Opção 2: Deploy Manual

1. **Build local:**
   ```bash
   npm install
   npm run build
   cp .htaccess out/
   ```

2. **Upload:** Faça upload da pasta `out/` para `public_html` na Hostinger.

📖 **Guia completo:** `DEPLOY_HOSTINGER.md`

## 🛠️ Desenvolvimento

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📁 Estrutura

```
├── app/              # Páginas e rotas
├── components/        # Componentes React
├── public/           # Arquivos estáticos
├── .github/          # GitHub Actions workflows
└── out/              # Build de produção (gerado)
```

## 🎨 Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **Lucide React** - Ícones

## 📝 Documentação

- `DEPLOY_GITHUB.md` - Deploy via GitHub (completo)
- `DEPLOY_GITHUB_SIMPLES.md` - Deploy via GitHub (rápido)
- `DEPLOY_HOSTINGER.md` - Deploy manual na Hostinger
- `INICIO_RAPIDO.md` - Início rápido
- `CHECKLIST_DEPLOY.txt` - Checklist de deploy

---

**Desenvolvido com ❤️**
