# Mesa do time (leia isto antes de qualquer coisa)

## Produto
Smart Shipping: envia arquivos do PC para o celular via QR Code. Sessão por link, arquivos somem em 5 min. Sem login.

## Mapa
- Front (`smart-shipping`): React 19 + Vite + Tailwind. Código em `src/` (components, hooks, services, config, utils). Tema por tokens CSS em `index.css` + `tailwind.config.js`.
- Back (`smart-shipping-backend`): Express 5. Código em `src/` (config, middleware, routes: api/access/texts/downloads, services: sessionStore/auth/zip/publicView, storage). Testes em `tests/`. `server.js` da raiz é a entrada do Render.
- Contrato (erros `{error}`; auth = `Authorization: Bearer <token>`, só em sessão com senha: 401; sessão inexistente: 404):
  - `POST /api/sessions {password?: 4..64}` → 201 `{ id, url, expiresAt, passwordRequired, token|null, fileTtlMs, maxFileBytes, maxVideoBytes, maxBatchBytes, maxFiles, allowedTypes }` · `POST /api/sessions/:id/unlock {password}` → `{ token, expiresAt }`
  - `GET /api/sessions/:id` (auth) → `{ id, expiresAt, passwordRequired, ...limites, zipUrl, files[], texts[] }`; file = `{ id, name, bytes, kind, url, downloadUrl, createdAt, expiresAt, from, downloadedAt }`; text = `{ id, text, from, createdAt, expiresAt }`
  - (auth) `POST .../files` (multipart `files`, `from` pc|phone) · `DELETE .../files/:fileId` · `POST .../texts {text: 1..5000, from}` (409 com 20 vivos, 413 >32kb) · `DELETE .../texts/:textId` · `POST .../code` → `{ code, codeExpiresAt }`
  - `POST /api/codes/resolve {code}` → `{ id, passwordRequired }` · `GET .../files/:fileId/download?k=&by=` · `GET .../files/:fileId/raw?k=` (memória) · `GET .../zip?k=&by=` (vem em `zipUrl`) · `GET /:id` → 302 `${FRONT_URL}/s/:id`
  - Força bruta: unlock 10/min por IP, 5 erros/5 min por sessão+IP, 20 erros trancam; resolve 5/min por IP e 60 erros/min global. Máx. 10 tokens; código vale 5 min e é de uso único.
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
1. Celular -> PC (PC mostra QR, celular envia, PC baixa). 2. Baixar tudo em ZIP. 3. Enviar texto/link. 4. Codigo de 6 numeros como alternativa ao QR. 6. PWA (+ share target no Android). 7. Aviso de "baixado" no PC. 8. Senha opcional na sessao.
Pronto = lint/build/testes ok, revisor APROVADO, qa PASSOU, cliente aprova. Sem servico pago; limites e tipos atuais mantidos.

## Bilhetes
[arquiteto] plano das 7 funcoes; pagina do celular vai para o front em /s/:id
[dev-backend] B1-B4 ok, npm test 40/40; nao testado no Cloudinary real
[dev-frontend] F1-F3 ok, lint/build verdes; nao testado em Android real

[dev] 22/12: corrigido grid no celular (grid-cols-1) e previa dos arquivos na fila/enviados (FileRow)
