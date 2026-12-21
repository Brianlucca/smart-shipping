# Mesa do time (leia isto antes de qualquer coisa)

## Produto
Smart Shipping: envia arquivos do PC para o celular via QR Code. Sessão por link, arquivos somem em 5 min. Sem login.

## Mapa
- Front (`smart-shipping`): React 19 + Vite + Tailwind. Código em `src/` (components, hooks, services, config, utils). Tema por tokens CSS em `index.css` + `tailwind.config.js`.
- Back (`smart-shipping-backend`): Express 5. Código em `src/` (config, middleware, routes, services, storage, views). Testes em `tests/`.
- Contrato: `POST /api/sessions` → `{ id, url, expiresAt, fileTtlMs, maxFileBytes, maxVideoBytes, maxBatchBytes, maxFiles, allowedTypes: { mimes, exts } }` · `GET /api/sessions/:id` → `{ id, expiresAt, files[] }` · `POST /api/sessions/:id/files` (multipart, campo `files`) · `DELETE /api/sessions/:id/files/:fileId` · `GET /:id` página de download (polling a cada 3s).
- Limites: 10 MB por arquivo comum (`MAX_FILE_MB`), 100 MB por vídeo (`MAX_VIDEO_MB`), 200 MB por lote (`MAX_BATCH_MB`), 10 arquivos por envio, arquivo vive 5 min, sessão 30 min. Sem cookies. Erros: 413 (tamanho, mensagem indica o limite do tipo), 415 "Tipo de arquivo não permitido." (lote inteiro falha).
- Allowlist (`src/storage/allowedTypes.js`, mimetype E extensão): jpg/png/gif/webp/avif/heic, mp4/webm/mov, mp3/wav/m4a/ogg, pdf, txt, csv, docx/xlsx/pptx/odt, zip. Sem html/svg/js/exe. O front lê a lista de `allowedTypes` na criação da sessão.
- Cloudinary: após apagar arquivos, apaga a pasta da sessão; falha de remoção fica em fila de retry. Pastas órfãs: `node scripts/limpar-pastas-vazias.js [--apply]` (back).
- Storage: Cloudinary se `CLOUDINARY_*` existir, senão memória (dev/testes).

## Padrões
- Front: componentes pequenos em `src/components`, lógica em `src/hooks`, chamadas HTTP só em `src/services`, constantes em `src/config`. Nenhum componente com mais de ~150 linhas.
- Back: `src/routes` só roteia, `src/services` tem a regra, `src/storage` esconde o provedor de arquivos, `src/middleware` valida. Nada de HTML embutido em rota.
- Dado do usuário escapado antes de ir para HTML. Nada de segredo no código.
- Commits: skill `commit-autoria` (em `repos/_ia/skills`).

## Visual
- Tema escuro por padrão, respeitando `prefers-color-scheme`. Um único acento (teal/ciano). Raios grandes, sombras suaves, sem gradiente poluído.
- O QR Code é o herói da tela. Mobile primeiro. Tokens em `tailwind.config.js`.

## QA
1. Front: `npm run lint` e `npm run build`. Back: `npm test` (`tests/`).
2. Fluxo: sessão → upload → página da sessão → expiração. Bordas: arquivo acima do limite, nome com `<script>`, sessão inexistente, upload vazio.
3. Visual: Playwright (instalado), screenshot em 390px e 1280px.

## Tarefa atual
Design: quem chega no site não entende o que é nem o que fazer. Tornar autoexplicativo (o que é, 3 passos: abrir no PC > escanear com o celular > enviar/baixar, aviso de privacidade/expiração, estados vazios e mensagens claras) no front e na página de download do back. Criar nova logo (SVG, marca + wordmark, favicon, tema escuro/claro).
Pronto = build/lint ok, screenshots 390px e 1280px, revisor APROVADO.

## Bilhetes
(vazio)
