# ⚙️ Configuração na Hostinger - Passo a Passo

## 🎯 Configuração Correta

### Na tela de "Configuração de compilação" da Hostinger, configure assim:

```
Configuração predefinida: Next.js
Branch: master (ou main, dependendo da sua branch)
Versão do node: 18.x (ou 20.x)
Diretório raiz: ./

Comando de construção: npm run build
Diretório de saída: out
Gerenciador de pacotes: npm
```

---

## 📋 Detalhes de Cada Campo

### 1. Configuração predefinida
✅ Selecione: **Next.js**

### 2. Branch
✅ Selecione: **master** (ou **main** se sua branch principal for main)

### 3. Versão do node
✅ Selecione: **18.x** ou **20.x** (não use 24.x, pode ter problemas)

### 4. Diretório raiz
✅ Deixe: **./** (ponto e barra)

### 5. Comando de construção
✅ Digite: **npm run build**

### 6. Diretório de saída
✅ **MUITO IMPORTANTE:** Digite: **out**

⚠️ **NÃO use `.next`** - isso é para builds normais do Next.js, não para export estático!

### 7. Gerenciador de pacotes
✅ Selecione: **npm**

---

## ⚠️ Problema: Build de Outro Projeto

Se você está vendo mensagens sobre `rest-express` ou `vite`, significa que:

1. **Há outro projeto na pasta** - Verifique se não há outro `package.json` na raiz
2. **Pasta errada** - Certifique-se de que está fazendo deploy da pasta correta
3. **Cache antigo** - Limpe o cache na Hostinger

### Solução:

1. **Verifique o package.json:**
   - Deve ter `"name": "iphone-lp"`
   - **NÃO** deve ter `"name": "rest-express"`

2. **Limpe a pasta no servidor:**
   - Delete todos os arquivos antigos
   - Faça upload novamente do projeto correto

3. **Verifique o diretório raiz:**
   - Deve apontar para a raiz do projeto Next.js
   - Não deve apontar para subpastas

---

## ✅ Checklist de Configuração

Antes de salvar, verifique:

- [ ] Configuração predefinida: **Next.js**
- [ ] Branch: **master** (ou sua branch principal)
- [ ] Versão do node: **18.x** ou **20.x** (não 24.x)
- [ ] Diretório raiz: **./**
- [ ] Comando de construção: **npm run build**
- [ ] **Diretório de saída: `out`** ← MUITO IMPORTANTE!
- [ ] Gerenciador de pacotes: **npm**

---

## 🔄 Após Configurar

1. **Salve a configuração**
2. **Execute o deploy** (ou aguarde o deploy automático)
3. **Verifique os logs** - Deve aparecer:
   ```
   > iphone-lp@1.0.0 build
   > next build
   ```
   **NÃO** deve aparecer `rest-express` ou `vite`

4. **Verifique a pasta `out`** - Deve ser criada após o build

---

## 🐛 Se Ainda Der Erro

### Erro: "No output directory found after build"

**Causa:** Diretório de saída está errado

**Solução:**
1. Verifique se o diretório de saída está como **`out`** (não `.next`)
2. Verifique se o build foi bem-sucedido nos logs
3. Verifique se a pasta `out` foi criada após o build

### Erro: Build de projeto errado (rest-express)

**Causa:** Há outro projeto na pasta ou configuração errada

**Solução:**
1. Verifique o `package.json` na raiz - deve ser `iphone-lp`
2. Limpe todos os arquivos antigos no servidor
3. Faça upload novamente do projeto correto
4. Verifique se não há outro `package.json` na pasta

---

## 📝 Resumo Rápido

```
✅ Next.js
✅ master
✅ 18.x ou 20.x
✅ ./
✅ npm run build
✅ out ← ESTE É O MAIS IMPORTANTE!
✅ npm
```

---

**Com essas configurações, o deploy deve funcionar! 🚀**

