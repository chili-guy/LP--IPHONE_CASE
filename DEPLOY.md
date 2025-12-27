# Instruções de Deploy na Hostinger

## ⚠️ IMPORTANTE: Build Estático

Este projeto está configurado para gerar arquivos estáticos (HTML/CSS/JS) que podem ser servidos por qualquer servidor web, sem necessidade de Node.js rodando.

## Passos para Deploy

### 1. Build Local (OBRIGATÓRIO)
Execute o build localmente antes de fazer upload:
```bash
npm install
npm run build
```

Isso vai gerar uma pasta `out/` com todos os arquivos estáticos.

### 2. Upload para Hostinger
**IMPORTANTE**: Faça upload APENAS da pasta `out/` para a Hostinger, não do código fonte!

- Acesse o File Manager da Hostinger
- Navegue até a pasta `public_html` (ou a pasta raiz do seu domínio)
- Faça upload de TODOS os arquivos da pasta `out/` para `public_html`
- Certifique-se de que o arquivo `.htaccess` está na raiz de `public_html`

### 3. Estrutura de Arquivos na Hostinger
Após o upload, a estrutura deve ser:
```
public_html/
├── index.html
├── .htaccess
├── _next/
│   ├── static/
│   └── ...
├── product/
│   └── index.html
└── ... (outros arquivos estáticos)
```

### 4. Permissões de Arquivo
Certifique-se de que os arquivos têm as permissões corretas:
- Arquivos: 644
- Pastas: 755
- `.htaccess`: 644

### 5. Verificações
- ✅ O arquivo `index.html` deve estar na raiz de `public_html`
- ✅ O arquivo `.htaccess` deve estar na raiz de `public_html`
- ✅ A pasta `_next/` deve estar presente com os arquivos estáticos
- ✅ Não deve haver pasta `node_modules` ou código fonte no servidor

## Solução de Problemas

### Erro 403 Forbidden
1. Verifique se o `.htaccess` está na raiz de `public_html`
2. Verifique as permissões dos arquivos (644 para arquivos, 755 para pastas)
3. Certifique-se de que fez upload da pasta `out/` completa, não do código fonte
4. Verifique se o `index.html` está na raiz

### Página em Branco
1. Verifique o console do navegador para erros
2. Certifique-se de que todos os arquivos da pasta `_next/` foram enviados
3. Verifique se o caminho dos assets está correto

### Rotas não funcionam
1. Verifique se o `.htaccess` está configurado corretamente
2. Certifique-se de que o módulo `mod_rewrite` está habilitado no servidor

## Comandos Úteis

### Build e Teste Local
```bash
npm run build
# Teste localmente (opcional)
npx serve out
```

### Verificar Estrutura do Build
```bash
ls -la out/
# Deve mostrar index.html, _next/, .htaccess, etc.
```

