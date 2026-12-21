# Smart Shipping

Envie arquivos do computador para o celular escaneando um QR Code. Sem cadastro, sem cabo, sem instalar nada.

> Projeto educacional e de portfólio. Não envie dados sensíveis.

## Sobre o projeto

Passar uma foto ou um PDF do computador para o celular costuma dar mais trabalho do que deveria: WhatsApp Web, e-mail para si mesmo, cabo USB, nuvem com login. O Smart Shipping resolve isso em três passos:

1. Escolha os arquivos no computador (arrastar, clicar ou colar com Ctrl+V).
2. Escaneie o QR Code com a câmera do celular.
3. Baixe os arquivos no celular.

Não existe conta nem login. Cada visita cria uma sessão temporária identificada por um link aleatório, e tudo some sozinho.

## Princípios

- **Temporário por padrão.** Os arquivos são apagados 5 minutos depois do envio e a sessão expira em 30 minutos.
- **Sem fricção.** Não pede cadastro, não usa cookies e não exige app: funciona no navegador do celular.
- **Acessível e responsivo.** Mobile first, tema escuro por padrão com tema claro automático, contraste AA, foco visível e respeito a `prefers-reduced-motion`.
- **Claro para quem chega.** A tela explica o que é, mostra os passos e deixa visíveis os limites e o tempo restante.

## O que ele faz

- Arrastar, clicar ou colar arquivos.
- QR Code com link copiável e opção de gerar uma sessão nova.
- Validação de tipo e tamanho antes de enviar, com barra de progresso e remoção individual.
- Lista dos arquivos enviados com contagem regressiva e botão de apagar.
- Limites pensados para o armazenamento gratuito: 10 MB por arquivo e até 100 MB para vídeo.

## Tecnologias

React 19, Vite e Tailwind CSS no front. O [backend](https://github.com/Brianlucca/smart-shipping-backend) é uma API Express que guarda os arquivos no Cloudinary.

## Organização do código

```
src/
  components/  peças de interface (QrPanel, DropZone, FileQueue, SentFiles…)
  hooks/       estado e regras de tela (useSession, useFileQueue, useNow)
  services/    chamadas HTTP
  config/      URL da API e limites padrão
  utils/       formatação e regras de arquivo
```

Os dois repositórios formam um só produto: este cuida da experiência, o backend cuida das sessões, do armazenamento e da expiração.
