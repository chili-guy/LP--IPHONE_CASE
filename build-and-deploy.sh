#!/bin/bash

# Script para build e preparação para deploy na Hostinger
# Uso: ./build-and-deploy.sh

echo "🚀 Iniciando build para deploy na Hostinger..."
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  node_modules não encontrado. Instalando dependências...${NC}"
    npm install
    echo ""
fi

# Limpar build anterior
if [ -d "out" ]; then
    echo -e "${YELLOW}🧹 Limpando build anterior...${NC}"
    rm -rf out
    echo ""
fi

# Executar build
echo -e "${GREEN}📦 Executando build...${NC}"
npm run build

# Verificar se o build foi bem-sucedido
if [ ! -d "out" ]; then
    echo -e "${RED}❌ Erro: Build falhou! A pasta 'out' não foi criada.${NC}"
    exit 1
fi

# Copiar .htaccess para a pasta out
if [ -f ".htaccess" ]; then
    echo -e "${GREEN}📋 Copiando .htaccess para pasta out...${NC}"
    cp .htaccess out/
    echo ""
else
    echo -e "${YELLOW}⚠️  Arquivo .htaccess não encontrado na raiz.${NC}"
    echo ""
fi

# Verificar estrutura
echo -e "${GREEN}✅ Build concluído com sucesso!${NC}"
echo ""
echo -e "${GREEN}📁 Estrutura da pasta 'out':${NC}"
ls -la out/ | head -20
echo ""
echo -e "${YELLOW}📤 Próximos passos:${NC}"
echo "1. Verifique se a pasta 'out' contém todos os arquivos necessários"
echo "2. Faça upload de TODOS os arquivos da pasta 'out' para 'public_html' na Hostinger"
echo "3. Certifique-se de que o arquivo '.htaccess' está incluído no upload"
echo "4. Configure as permissões: 644 para arquivos, 755 para pastas"
echo ""
echo -e "${GREEN}✨ Pronto para deploy!${NC}"

