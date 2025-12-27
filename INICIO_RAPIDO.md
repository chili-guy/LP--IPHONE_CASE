# ⚡ Início Rápido - Deploy Hostinger

## 🎯 3 Passos Simples

### 1️⃣ Build
```bash
npm install
npm run build
```

### 2️⃣ Copiar .htaccess
```bash
cp .htaccess out/
```

### 3️⃣ Upload
Faça upload de **TODOS os arquivos** da pasta `out/` para `public_html` na Hostinger.

---

## ✅ Verificações Essenciais

Após o upload, verifique:
- ✅ Arquivo `.htaccess` está em `public_html/`
- ✅ Permissões: 644 (arquivos) e 755 (pastas)
- ✅ Site abre no navegador sem erro 403

---

## 📚 Documentação Completa

- **Guia Detalhado:** `DEPLOY_HOSTINGER.md`
- **Checklist:** `CHECKLIST_DEPLOY.txt`
- **Script Automático:** `./build-and-deploy.sh`

---

## 🆘 Problema 403?

1. Verifique se `.htaccess` está em `public_html/`
2. Verifique permissões (644)
3. Certifique-se de que fez upload da pasta `out/` completa

---

**Pronto! 🚀**

