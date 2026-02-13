# 🚀 Deploy no GitHub Pages

## ✅ Configuração Concluída

Seu projeto já está configurado para publicar no GitHub Pages!

## 📋 Passos para Publicar

### Opção 1: Deploy Automático (Recomendado)

1. **Criar repositório no GitHub:**
   - Acesse [github.com](https://github.com) e crie um novo repositório chamado `buyStore`
   - **NÃO** inicialize com README (já tem um aqui)

2. **Conectar seu projeto ao GitHub:**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit - Assistência Apple Landing Page"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/buyStore.git
   git push -u origin main
   ```

3. **Ativar GitHub Pages:**
   - Vá em Settings → Pages
   - Em "Build and deployment":
     - **Source:** GitHub Actions
   - Pronto! O deploy automático está configurado

4. **Acessar o site:**
   - URL será: `https://SEU-USUARIO.github.io/buyStore/`
   - Após o primeiro push, o deploy automático inicia
   - Acompanhe o progresso na aba "Actions"

### Opção 2: Deploy Manual

Se preferir fazer deploy manualmente via linha de comando:

```powershell
# Buildar e fazer deploy
npm run deploy
```

Este comando:
- Executa automaticamente `npm run build`
- Cria uma branch `gh-pages` com os arquivos compilados
- Faz push para o GitHub

Depois, nas configurações do repositório:
- Settings → Pages
- **Source:** Deploy from a branch
- **Branch:** gh-pages / (root)

## 🔧 Arquivos Configurados

- ✅ **vite.config.js** - Base path `/buyStore/` configurado
- ✅ **package.json** - Scripts `predeploy` e `deploy` adicionados
- ✅ **gh-pages** - Dependência instalada
- ✅ **.github/workflows/deploy.yml** - Deploy automático configurado
- ✅ **public/.nojekyll** - Evita processamento Jekyll

## 🎯 Comandos Úteis

```powershell
# Desenvolvimento local
npm run dev

# Build de produção (testa antes do deploy)
npm run build

# Preview do build localmente
npm run preview

# Deploy manual para GitHub Pages
npm run deploy
```

## ⚠️ Importante

- Substitua `SEU-USUARIO` pelo seu username do GitHub nos comandos
- O site ficará disponível em: `https://SEU-USUARIO.github.io/buyStore/`
- A primeira publicação pode demorar 1-2 minutos para ficar online
- Toda vez que fizer `git push` na branch `main`, o site atualiza automaticamente

## 🐛 Troubleshooting

**Site não carrega CSS/JS:**
- Verifique se o `base: '/buyStore/'` está correto no vite.config.js
- Nome do repo deve corresponder exatamente ao configurado

**Deploy falha:**
- Verifique se GitHub Actions está habilitado (Settings → Actions)
- Confira os logs na aba "Actions" do repositório

**Página 404:**
- Aguarde 1-2 minutos após o primeiro deploy
- Verifique se GitHub Pages está ativado nas configurações

## 📱 Seu Site

Landing Page de Assistência Técnica Apple com:
- ✨ Design técnico profissional dark theme
- 🎨 Texturas PCB e ícones outline
- 💫 Animação de digitação no Hero
- 🔧 Wizard de orçamento em 3 passos
- 📊 Seção de autoridade do técnico
- 📝 Processo "Como Funciona" detalhado
- 📞 Integração direta com WhatsApp

Boa sorte com sua landing page! 🍀
