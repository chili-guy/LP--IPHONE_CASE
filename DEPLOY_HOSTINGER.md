# 🚀 Guia Completo de Deploy na Hostinger

## 📋 Pré-requisitos

- Node.js 18.x ou superior instalado localmente
- Acesso ao File Manager da Hostinger
- Todos os arquivos do projeto baixados

---

## 🔧 Passo 1: Preparar o Build Local

### 1.1 Instalar Dependências
```bash
npm install
```

### 1.2 Executar o Build
```bash
npm run build
```

**O que acontece:**
- Next.js vai gerar uma pasta `out/` com todos os arquivos estáticos
- Esta pasta contém HTML, CSS, JavaScript e todas as imagens otimizadas
- **NÃO precisa de Node.js no servidor!**

### 1.3 Verificar o Build
Após o build, você deve ver:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages
✓ Finalizing page optimization
```

E uma pasta `out/` será criada na raiz do projeto.

---

## 📤 Passo 2: Preparar Arquivos para Upload

### 2.1 Verificar Conteúdo da Pasta `out/`
```bash
ls -la out/
```

Você deve ver:
- `index.html` (página principal)
- `.htaccess` (configuração do servidor)
- `_next/` (arquivos JavaScript e CSS)
- `product/` (página de produto, se houver)
- Todas as imagens da pasta `public/`

### 2.2 Copiar .htaccess para a pasta out/
**IMPORTANTE:** Certifique-se de que o arquivo `.htaccess` está dentro da pasta `out/` antes de fazer upload!

```bash
cp .htaccess out/
```

---

## 🌐 Passo 3: Upload na Hostinger

### 3.1 Acessar File Manager
1. Faça login no painel da Hostinger
2. Vá em **File Manager**
3. Navegue até `public_html` (ou a pasta raiz do seu domínio)

### 3.2 Limpar Pasta (se necessário)
⚠️ **CUIDADO:** Se já houver arquivos antigos, faça backup primeiro!

- Delete todos os arquivos antigos de `public_html`
- Ou renomeie a pasta atual para backup

### 3.3 Fazer Upload
1. Selecione **todos os arquivos** da pasta `out/`
2. Faça upload para `public_html`
3. **Certifique-se de incluir:**
   - ✅ `index.html`
   - ✅ `.htaccess` (muito importante!)
   - ✅ Pasta `_next/` completa
   - ✅ Todas as imagens
   - ✅ Pasta `product/` (se existir)

### 3.4 Verificar Permissões
Após o upload, verifique as permissões:
- **Arquivos:** 644
- **Pastas:** 755
- **`.htaccess`:** 644

No File Manager da Hostinger:
1. Selecione todos os arquivos
2. Clique com botão direito → **Change Permissions**
3. Arquivos: `644`
4. Pastas: `755`

---

## ✅ Passo 4: Verificar o Deploy

### 4.1 Testar o Site
1. Acesse seu domínio no navegador
2. Verifique se a página carrega corretamente
3. Teste a navegação entre páginas
4. Verifique se as imagens aparecem

### 4.2 Verificar Console do Navegador
- Pressione `F12` no navegador
- Vá na aba **Console**
- Não deve haver erros 404 ou 403

### 4.3 Verificar Estrutura de Arquivos
No File Manager, verifique se a estrutura está assim:
```
public_html/
├── index.html          ← Página principal
├── .htaccess          ← Configuração (MUITO IMPORTANTE!)
├── _next/
│   └── static/        ← JavaScript e CSS
├── product/
│   └── index.html     ← Página de produto
└── [imagens]          ← Todas as imagens
```

---

## 🐛 Solução de Problemas

### ❌ Erro 403 Forbidden
**Causas possíveis:**
1. Arquivo `.htaccess` não está na raiz de `public_html`
2. Permissões incorretas (deve ser 644)
3. Módulo `mod_rewrite` não está habilitado no servidor

**Solução:**
1. Verifique se `.htaccess` está em `public_html/`
2. Verifique permissões (644)
3. Entre em contato com suporte da Hostinger se persistir

### ❌ Página em Branco
**Causas possíveis:**
1. Arquivos JavaScript não foram carregados
2. Pasta `_next/` não foi enviada completamente
3. Caminhos incorretos nos arquivos

**Solução:**
1. Verifique o console do navegador (F12)
2. Certifique-se de que a pasta `_next/` está completa
3. Verifique se todos os arquivos foram enviados

### ❌ Imagens não Aparecem
**Causas possíveis:**
1. Imagens não foram enviadas
2. Caminhos incorretos

**Solução:**
1. Verifique se todas as imagens estão em `public_html/`
2. Verifique os caminhos no código (devem ser relativos)

### ❌ Rotas não Funcionam
**Causas possíveis:**
1. `.htaccess` não está configurado corretamente
2. Módulo `mod_rewrite` não está habilitado

**Solução:**
1. Verifique se `.htaccess` está presente e com permissão 644
2. Entre em contato com suporte da Hostinger

---

## 📝 Checklist Final

Antes de considerar o deploy completo, verifique:

- [ ] Build executado com sucesso (`npm run build`)
- [ ] Pasta `out/` foi criada
- [ ] Arquivo `.htaccess` está em `out/`
- [ ] Todos os arquivos de `out/` foram enviados para `public_html`
- [ ] Permissões estão corretas (644 para arquivos, 755 para pastas)
- [ ] Site está acessível no navegador
- [ ] Não há erros no console do navegador
- [ ] Imagens estão carregando
- [ ] Navegação entre páginas funciona

---

## 🔄 Atualizar o Site (Futuras Atualizações)

Quando precisar atualizar o site:

1. Faça as alterações no código
2. Execute `npm run build` novamente
3. Faça upload apenas dos arquivos alterados (ou todos, se preferir)
4. Limpe o cache do navegador (Ctrl+F5)

---

## 📞 Suporte

Se encontrar problemas:
1. Verifique este guia novamente
2. Verifique o console do navegador (F12)
3. Entre em contato com o suporte da Hostinger
4. Verifique os logs de erro do servidor (se tiver acesso)

---

## ✨ Dicas Importantes

- ⚠️ **NUNCA** faça upload da pasta `node_modules/` - ela é muito grande e não é necessária
- ⚠️ **SEMPRE** faça backup antes de substituir arquivos
- ✅ Use sempre a pasta `out/` gerada pelo build, nunca o código fonte
- ✅ Mantenha o `.htaccess` sempre na raiz de `public_html`

---

**Boa sorte com o deploy! 🚀**

