FROM node:22-bookworm AS builder

RUN npm install -g pnpm@11

WORKDIR /app

ENV CI=true

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY config/database.js ./config/

RUN pnpm install --frozen-lockfile


FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g pnpm@11

RUN groupadd -r app && useradd -r -g app -d /app -s /sbin/nologin app

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --chown=app:app . .

USER app

EXPOSE 3003

CMD ["node", "server.js"]
