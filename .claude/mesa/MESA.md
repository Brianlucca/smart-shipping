# Mesa do time (leia isto antes de qualquer coisa)

## Produto
Smart Shipping: envia arquivos do PC para o celular via QR Code. Sessão por link, arquivos somem em 5 min. Sem login.

## Mapa
- Front (`smart-shipping`): React 19 + Vite + Tailwind. Código em `src/` (components, hooks, services, config, utils). Tema por tokens CSS em `index.css` + `tailwind.config.js`.
- Back (`smart-shipping-backend`): Express 5. Código em `src/` (config, middleware, routes, services, storage, views). Testes em `tests/`.
- Contrato: `POST /api/sessions` → `{ id, url, expiresAt, fileTtlMs, maxFileBytes, maxFiles }` · `GET /api/sessions/:id` → `{ id, expiresAt, files[] }` · `POST /api/sessions/:id/files` (multipart, campo `files`) · `DELETE /api/sessions/:id/files/:fileId` · `GET /:id` página de download (polling a cada 3s).
- Limites: 10 MB por arquivo (plano gratuito do Cloudinary), 10 arquivos por envio, arquivo vive 5 min, sessão 30 min. Sem cookies.
- Storage: Cloudinary se `CLOUDINARY_*` existir, senão memória (dev/testes).

## Padrões
Ver `.claude/agents/dev.md`. Commits: skill `commit-autoria`.

## Tarefa atual
(vazio)

## Bilhetes
(vazio)
