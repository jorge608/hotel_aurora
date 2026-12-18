# ---- Etapa 1: compilar ----
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_APP_VERSION=dev
ARG VITE_HOTEL_PHONE="+51 984 000 000"
ENV VITE_APP_VERSION=$VITE_APP_VERSION VITE_HOTEL_PHONE=$VITE_HOTEL_PHONE
RUN npm run build

# ---- Etapa 2: servir con nginx ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1/healthz || exit 1
