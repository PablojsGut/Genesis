FROM node:22-bookworm-slim AS builder

RUN npm install -g pnpm@11

WORKDIR /app

ENV CI=true

COPY package.json pnpm-lock.yaml .npmrc ./

RUN pnpm install --frozen-lockfile


FROM node:22-bookworm-slim

RUN npm install -g pnpm@11

RUN groupadd -r app && useradd -r -g app -d /app -s /sbin/nologin app

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --chown=app:app . .

USER app

EXPOSE 3004

CMD ["node", "server.js"]
