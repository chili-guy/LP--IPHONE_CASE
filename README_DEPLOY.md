# 🚀 Deploy Rápido - Hostinger

## ⚡ Comandos Rápidos

```bash
# 1. Instalar dependências (se ainda não fez)
npm install

# 2. Fazer build
npm run build

# 3. Copiar .htaccess para pasta out
cp .htaccess out/

# 4. Fazer upload da pasta 'out' completa para public_html na Hostinger
```

## 📋 Checklist

- [ ] Build executado (`npm run build`)
- [ ] Pasta `out/` criada
- [ ] `.htaccess` copiado para `out/`
- [ ] Upload de TODOS os arquivos de `out/` para `public_html`
- [ ] Permissões: 644 (arquivos) e 755 (pastas)
- [ ] Site funcionando no navegador

## 📖 Guia Completo

Veja o arquivo `DEPLOY_HOSTINGER.md` para instruções detalhadas.

## ⚠️ Importante

- **NÃO** faça upload de `node_modules/`
- **SEMPRE** faça upload da pasta `out/` completa
- **CERTIFIQUE-SE** de que `.htaccess` está incluído no upload

