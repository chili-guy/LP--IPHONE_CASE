# ✅ Configuração CORRETA na Hostinger

## ⚠️ PROBLEMA IDENTIFICADO

O erro mostra que está rodando `rest-express` em vez do projeto Next.js. Isso acontece porque:

1. **Diretório de saída está errado:** Você colocou `.out` mas deve ser `out` (sem o ponto)
2. **Pode haver outro projeto na pasta** ou cache antigo

---

## ✅ CONFIGURAÇÃO CORRETA

Na tela de "Configuração de compilação" da Hostinger:

```
┌─────────────────────────────────────────────────────────┐
│ Configuração predefinida:  Next.js                     │
│ Branch:                    main (ou master)            │
│ Versão do node:            20.x                        │
│ Diretório raiz:            ./                           │
│                                                         │
│ Comando de construção:     npm run build              │
│ Diretório de saída:        out  ← SEM O PONTO!       │
│ Gerenciador de pacotes:    npm                         │
└─────────────────────────────────────────────────────────┘
```

### ⚠️ IMPORTANTE:

- **Diretório de saída:** `out` (não `.out`, não `.next`)
- **Sem ponto no início!**

---

## 🔧 SOLUÇÃO PARA O ERRO "rest-express"

### Passo 1: Limpar Cache na Hostinger

1. Acesse o File Manager da Hostinger
2. Delete a pasta `.next` se existir
3. Delete a pasta `node_modules` se existir
4. Delete qualquer arquivo de build antigo

### Passo 2: Verificar package.json

Certifique-se de que o `package.json` na raiz tem:
```json
{
  "name": "iphone-lp",
  ...
}
```

**NÃO** deve ter `"name": "rest-express"`

### Passo 3: Configurar Corretamente

Use exatamente estas configurações:

| Campo | Valor |
|-------|-------|
| Configuração predefinida | **Next.js** |
| Branch | **main** (ou master) |
| Versão do node | **20.x** |
| Diretório raiz | **./** |
| Comando de construção | **npm run build** |
| **Diretório de saída** | **out** ← SEM PONTO! |
| Gerenciador de pacotes | **npm** |

### Passo 4: Salvar e Testar

1. Salve a configuração
2. Execute o deploy
3. Verifique os logs - deve aparecer:
   ```
   > iphone-lp@1.0.0 build
   > node .hostinger-build-check.js && next build
   ```

**NÃO** deve aparecer `rest-express` ou `vite`

---

## ✅ CHECKLIST FINAL

Antes de salvar, confirme:

- [ ] Diretório de saída está como **`out`** (sem ponto, sem `.next`)
- [ ] Comando de construção: **`npm run build`**
- [ ] Versão do node: **20.x** (não 24.x)
- [ ] Configuração predefinida: **Next.js**
- [ ] Limpei cache/arquivos antigos no servidor

---

## 🐛 Se Ainda Der Erro

### Erro: "rest-express" ou "vite"

**Solução:**
1. Delete TODOS os arquivos na pasta do servidor
2. Faça upload novamente do projeto completo do GitHub
3. Certifique-se de que o `package.json` correto está na raiz
4. Configure novamente com as configurações acima

### Erro: "No output directory found"

**Solução:**
1. Verifique se o diretório de saída está como **`out`** (não `.out`)
2. Verifique se o build foi bem-sucedido nos logs
3. Verifique se apareceu "Creating an optimized production build" nos logs

---

## 📝 RESUMO

**A configuração mais importante:**

```
Diretório de saída: out
```

**NÃO use:**
- ❌ `.out`
- ❌ `.next`
- ❌ `dist`
- ❌ `build`

**USE:**
- ✅ `out`

---

**Com essa configuração, deve funcionar! 🚀**

