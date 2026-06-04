FROM node:22-bookworm-slim AS builder

RUN npm install -g pnpm@11

WORKDIR /app

ENV CI=true

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./

RUN pnpm install --frozen-lockfile

COPY . .

ARG VITE_API_APP
ARG VITE_API_APP_KEY
ARG VITE_APIS
ARG VITE_APIS_KEY
ARG VITE_ENCRYPTION_KEY

ENV VITE_API_APP=$VITE_API_APP
ENV VITE_API_APP_KEY=$VITE_API_APP_KEY
ENV VITE_APIS=$VITE_APIS
ENV VITE_APIS_KEY=$VITE_APIS_KEY
ENV VITE_ENCRYPTION_KEY=$VITE_ENCRYPTION_KEY

RUN pnpm build


FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
