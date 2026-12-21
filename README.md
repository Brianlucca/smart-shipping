# Smart Shipping — Frontend

Envie arquivos do computador para o celular escaneando um QR Code. Sem login. Os arquivos somem em 5 minutos.

> Projeto educacional e de portfólio. Não envie dados sensíveis.

## Recursos
- Arrastar, clicar ou colar (Ctrl+V) arquivos
- QR Code + link copiável, botão de nova sessão (gera uma sessão nova de verdade)
- Validação de tamanho antes de enviar, barra de progresso, remoção individual
- Lista dos arquivos já enviados com contagem regressiva e botão de apagar
- Tema escuro por padrão, claro automático (`prefers-color-scheme`), mobile first, acessível

## Rodando
Precisa do [backend](https://github.com/Brianlucca/smart-shipping-backend) em `http://localhost:3000` (sem credenciais ele guarda em memória).
```bash
npm install
npm run dev
```
Outro endereço de API: `VITE_API_URL=https://minha-api npm run dev`.
Para testar com o celular na mesma rede, abra o front pelo IP do computador e libere essa origem no backend com `ALLOWED_ORIGINS=http://SEU_IP:5173`.

## Estrutura
```
src/
  components/  peças de interface (QrPanel, DropZone, FileQueue, SentFiles…)
  hooks/       useSession, useFileQueue, useNow
  services/    chamadas HTTP
  config/      URL da API
  utils/       formatação
```

## Time de agents
Este repo traz um time para o Claude Code em `.claude/`: use `/time` em qualquer pedido. Veja `.claude/mesa/MESA.md`.
