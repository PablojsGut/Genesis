FROM node:20-bookworm-slim AS builder

WORKDIR /app

ENV CI=true

COPY package.json package-lock.json .npmrc ./

# npm ci instala EXACTAMENTE lo del lockfile (reproducible, sin resolver rangos).
# --ignore-scripts evita ejecutar scripts arbitrarios de dependencias.
RUN npm ci --omit=dev --ignore-scripts


FROM node:20-bookworm-slim

RUN groupadd -r app && useradd -r -g app -d /app -s /sbin/nologin app

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --chown=app:app . .

USER app

EXPOSE 3004

CMD ["node", "server.js"]
