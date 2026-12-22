FROM node:22-alpine AS bouw
WORKDIR /app
COPY . .
RUN node build.mjs

FROM nginx:1.28-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 start.sh /docker-entrypoint.d/50-site.sh
COPY --from=bouw /app/public /usr/share/nginx/html
