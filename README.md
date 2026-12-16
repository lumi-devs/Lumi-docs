# Lumi Docs

Official documentation and guides for **[Lumi](https://github.com/lumi-devs/Lumi)**, the self-hosted, modular Discord bot.

🌐 **Live Website:** [https://lumi-devs.github.io/Lumi-docs](https://lumi-devs.github.io/Lumi-docs)

---

## Overview

Built with **Next.js 16**, **React 19**, **Fumadocs 16**, and **Tailwind CSS 4**, this repository hosts the user-facing guides, module references, deployment recipes, and add-on SDK documentation for Lumi v2.

- `content/getting-started/` — Prerequisites, quickstart, configuration, and updates.
- `content/guides/` — Guides for moderation, automod, main roles, betrayal guard, sticky messages, server branding, logging, tickets, economy, and permits.
- `content/addons/` — SDK reference and packaging guides for third-party add-ons.
- `content/deploy/` — Docker Compose, Prometheus observability, and multi-cluster sharding.
- `content/reference/` — Architecture, CLI, commands, environment variables, permits, and HTTP RPC API.

## Local Development

```sh
bun install
bun run dev
```

Open [http://localhost:3001](http://localhost:3001) to preview locally, or run `bun run build` for a static export to `dist/`.

## Automated Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via [deploy.yml](.github/workflows/deploy.yml).

## License

GNU Affero General Public License v3.0 (AGPL-3.0). See [LICENSE](LICENSE).
