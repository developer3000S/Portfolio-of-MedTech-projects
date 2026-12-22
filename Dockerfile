# Stage 1: Build static Vite SPA (copies src/assets and img/ into dist/)
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install --no-audit --no-fund

COPY . .
RUN npm run build

# Stage 2: Serve static bundle via Nginx on port 8080
FROM nginx:1.27-alpine

RUN printf '%s\n' \
  'server {' \
  '    listen 8080;' \
  '    server_name _;' \
  '    root /usr/share/nginx/html;' \
  '    index index.html;' \
  '' \
  '    gzip on;' \
  '    gzip_types text/plain text/css application/javascript application/json image/svg+xml;' \
  '    gzip_min_length 1024;' \
  '' \
  '    add_header X-Content-Type-Options "nosniff" always;' \
  '    add_header X-Frame-Options "SAMEORIGIN" always;' \
  '    add_header Referrer-Policy "strict-origin-when-cross-origin" always;' \
  '' \
  '    location = /healthz {' \
  '        access_log off;' \
  '        default_type text/plain;' \
  '        return 200 "ok\n";' \
  '    }' \
  '' \
  '    location /assets/ {' \
  '        expires 30d;' \
  '        add_header Cache-Control "public, immutable";' \
  '    }' \
  '' \
  '    location /img/ {' \
  '        expires 7d;' \
  '        add_header Cache-Control "public";' \
  '    }' \
  '' \
  '    location = /index.html {' \
  '        add_header Cache-Control "no-cache";' \
  '    }' \
  '' \
  '    location / {' \
  '        try_files $uri $uri/ /index.html;' \
  '    }' \
  '}' \
  > /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
