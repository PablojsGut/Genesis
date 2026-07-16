FROM node:22-bookworm AS builder

WORKDIR /app

ENV CI=true

COPY package.json package-lock.json ./

RUN npm ci --ignore-scripts

COPY config/database.js ./config/


FROM node:22-bookworm-slim

# bcryptjs es JavaScript puro: ya no se compilan módulos nativos, así que no
# hace falta el toolchain (python3/make/g++).
RUN groupadd -r app && useradd -r -g app -d /app -s /sbin/nologin app

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --chown=app:app . .

USER app

EXPOSE 3003

CMD ["node", "server.js"]
