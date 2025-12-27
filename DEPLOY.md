# Instruções de Deploy na Hostinger

## Problema Identificado
O build que está rodando na Hostinger é de outro projeto (`rest-express`). Certifique-se de que está fazendo upload do projeto correto.

## Passos para Deploy

### 1. Build Local (Opcional - para testar)
```bash
npm run build
```

### 2. Upload para Hostinger
- Faça upload de TODOS os arquivos do projeto para a Hostinger
- Certifique-se de que o `package.json` correto está sendo enviado
- O `package.json` deve ter o nome `"iphone-lp"` e não `"rest-express"`

### 3. Configuração na Hostinger
1. Acesse o painel de controle da Hostinger
2. Vá em **Node.js** ou **Aplicações**
3. Configure:
   - **Comando de Build**: `npm run build`
   - **Comando de Start**: `npm start`
   - **Versão do Node.js**: 18.x ou superior

### 4. Verificações Importantes
- Certifique-se de que não há outro `package.json` na pasta raiz
- Verifique se não há arquivos de outro projeto (como `script/build.ts`)
- O projeto deve usar Next.js, não Vite

### 5. Estrutura de Arquivos Esperada
```
/
├── app/
├── components/
├── public/
├── package.json (deve ser "iphone-lp")
├── next.config.js
├── .htaccess
└── ...
```

## Comandos no Terminal da Hostinger
Se tiver acesso SSH:
```bash
cd /caminho/do/projeto
npm install
npm run build
npm start
```

## Solução de Problemas
Se ainda aparecer o build do `rest-express`:
1. Limpe a pasta no servidor
2. Faça upload novamente de todos os arquivos
3. Verifique se não há cache de build antigo
4. Certifique-se de que o `package.json` correto está na raiz

