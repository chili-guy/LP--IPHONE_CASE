# ⚡ Deploy via GitHub - Guia Rápido

## 🎯 3 Passos Simples

### 1️⃣ Configurar Secrets no GitHub

No seu repositório GitHub:
- **Settings** → **Secrets and variables** → **Actions**
- Adicione 3 secrets:
  - `HOSTINGER_FTP_HOST` → `ftp.seusite.com`
  - `HOSTINGER_FTP_USER` → `seu_usuario_ftp`
  - `HOSTINGER_FTP_PASSWORD` → `sua_senha_ftp`

### 2️⃣ Fazer Push

```bash
git add .
git commit -m "Atualização"
git push origin master
```

### 3️⃣ Pronto!

O GitHub Actions vai fazer o build e deploy automaticamente! 🚀

---

## 📥 Se Preferir Upload Manual

1. Após o push, vá em **Actions** no GitHub
2. Baixe o artefato `deploy-files`
3. Extraia e faça upload para `public_html` na Hostinger

---

**Veja `DEPLOY_GITHUB.md` para instruções detalhadas.**

