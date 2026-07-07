# policiafivemrp

Sistema Inteligente Policial construído com React, Vite e TypeScript.

## Scripts

- `npm.cmd run dev`
- `npm.cmd run build`
- `npm.cmd run lint`

## Deploy no Cloudflare Pages

Este projeto gera saída estática em `dist`.

Use estas configurações no Cloudflare Pages:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: deixe vazio

Importante:

- Não configure `dist` como Root directory.
- O erro `Cannot find cwd: /opt/buildhome/repo/dist` acontece quando o Cloudflare tenta executar o build dentro de `dist`, mas esse diretório é criado apenas depois do build.

## Wrangler

O repositório inclui `wrangler.toml` com:

- `pages_build_output_dir = "dist"`

Isso ajuda a manter a saída alinhada com o Cloudflare Pages, mas o Root directory do projeto no painel ainda precisa apontar para a raiz do repositório.
