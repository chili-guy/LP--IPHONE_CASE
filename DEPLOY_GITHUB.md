# 🚀 Deploy via GitHub - Hostinger

Este guia explica como configurar deploy automático via GitHub para a Hostinger.

---

## 📋 Opções de Deploy

### Opção 1: Deploy Automático via FTP (Recomendado)
O GitHub Actions faz o build e faz upload automaticamente para a Hostinger via FTP.

### Opção 2: Deploy Manual via GitHub
O GitHub Actions faz o build e você baixa os arquivos para fazer upload manual.

---

## 🔧 Configuração - Opção 1 (Deploy Automático)

### Passo 1: Obter Credenciais FTP da Hostinger

1. Acesse o painel da Hostinger
2. Vá em **FTP Accounts** ou **File Manager**
3. Crie uma conta FTP (se não tiver) ou use as credenciais existentes:
   - **Host/FTP Server:** (ex: `ftp.seusite.com` ou IP)
   - **Usuário:** (seu usuário FTP)
   - **Senha:** (sua senha FTP)

### Passo 2: Configurar Secrets no GitHub

1. Acesse seu repositório no GitHub
2. Vá em **Settings** → **Secrets and variables** → **Actions**
3. Clique em **New repository secret**
4. Adicione os seguintes secrets:

   **Secret 1:**
   - Name: `HOSTINGER_FTP_HOST`
   - Value: `ftp.seusite.com` (ou o IP do servidor FTP)

   **Secret 2:**
   - Name: `HOSTINGER_FTP_USER`
   - Value: `seu_usuario_ftp`

   **Secret 3:**
   - Name: `HOSTINGER_FTP_PASSWORD`
   - Value: `sua_senha_ftp`

### Passo 3: Fazer Push

Agora, sempre que você fizer push para a branch `master` ou `main`, o deploy será feito automaticamente!

```bash
git add .
git commit -m "Atualização do site"
git push origin master
```

O GitHub Actions vai:
1. ✅ Fazer build do projeto
2. ✅ Preparar os arquivos estáticos
3. ✅ Fazer upload via FTP para a Hostinger
4. ✅ Seu site estará atualizado automaticamente!

---

## 📥 Configuração - Opção 2 (Deploy Manual)

Se preferir fazer upload manual:

### Passo 1: Fazer Push

```bash
git add .
git commit -m "Atualização do site"
git push origin master
```

### Passo 2: Baixar Artefatos do Build

1. Acesse seu repositório no GitHub
2. Vá em **Actions**
3. Clique no workflow mais recente
4. Na seção **Artifacts**, baixe `deploy-files`
5. Extraia o arquivo `deploy.tar.gz` ou use a pasta `out/`

### Passo 3: Upload Manual

Faça upload dos arquivos extraídos para `public_html` na Hostinger.

---

## 🎯 Como Funciona

### Workflow Automático

1. **Trigger:** Push para `master` ou `main`
2. **Build:** Instala dependências e faz build do Next.js
3. **Preparação:** Copia `.htaccess` para pasta `out/`
4. **Deploy:** Faz upload via FTP (se configurado) ou cria artefato para download

### Arquivos Gerados

- Pasta `out/` com todos os arquivos estáticos
- Arquivo `deploy.tar.gz` compactado (para download manual)

---

## ✅ Verificação

Após o deploy:

1. Acesse seu site no navegador
2. Verifique se está funcionando
3. Teste a navegação entre páginas
4. Verifique o console do navegador (F12) para erros

---

## 🐛 Troubleshooting

### Erro de FTP

**Problema:** Deploy via FTP falha

**Soluções:**
1. Verifique se as credenciais FTP estão corretas nos Secrets
2. Verifique se o servidor FTP permite conexões externas
3. Tente usar o IP do servidor em vez do domínio
4. Verifique se a porta FTP está correta (geralmente 21)

### Build Falha

**Problema:** Build falha no GitHub Actions

**Soluções:**
1. Verifique os logs do GitHub Actions
2. Teste o build localmente: `npm run build`
3. Verifique se todas as dependências estão no `package.json`

### Site não Atualiza

**Problema:** Deploy foi bem-sucedido mas site não atualiza

**Soluções:**
1. Limpe o cache do navegador (Ctrl+F5)
2. Verifique se os arquivos foram enviados corretamente
3. Verifique permissões dos arquivos (644 para arquivos, 755 para pastas)

---

## 🔄 Atualizações Futuras

Para atualizar o site:

1. Faça suas alterações no código
2. Commit e push:
   ```bash
   git add .
   git commit -m "Descrição da atualização"
   git push origin master
   ```
3. O deploy será feito automaticamente (se configurado)
4. Aguarde alguns minutos e verifique o site

---

## 📝 Notas Importantes

- ⚠️ **Nunca** commite credenciais FTP no código
- ✅ Use sempre **Secrets** do GitHub para informações sensíveis
- ✅ O workflow roda automaticamente em cada push para `master`
- ✅ Você pode executar manualmente em **Actions** → **Run workflow**

---

## 🎉 Pronto!

Agora seu site tem deploy automático via GitHub! 🚀

Qualquer push para `master` vai atualizar o site automaticamente na Hostinger.

