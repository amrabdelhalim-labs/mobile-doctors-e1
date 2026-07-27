# check=skip=SecretsUsedInArgOrEnv
# The flagged values are intentionally fixed, non-production defaults for an
# isolated offline demo image; no production credential is embedded here.
FROM node:24-bookworm-slim AS client-builder

WORKDIR /build/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY client/ ./

ENV API_URL=/ \
    DEMO_MODE=true \
    GOOGLE_API_KEY=

RUN npm run build:web

FROM node:24-bookworm-slim AS server-dependencies

WORKDIR /build/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

FROM node:24-bookworm-slim

RUN apt-get update \
    && apt-get install --yes --no-install-recommends postgresql postgresql-client \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=server-dependencies /build/server/node_modules ./node_modules
COPY server/ ./
COPY --from=client-builder /build/client/dist ./public
COPY docker/entrypoint.sh /usr/local/bin/mobile-doctors-entrypoint

RUN chmod 0755 /usr/local/bin/mobile-doctors-entrypoint \
    && install -d -m 0700 -o postgres -g postgres /var/lib/postgresql/demo-data \
    && install -d -m 0755 -o postgres -g postgres /run/postgresql

ENV PORT=3000 \
    DB_NAME=mobile_doctors \
    DB_USER=postgres \
    DB_PASSWORD= \
    DB_HOST=127.0.0.1 \
    DB_PORT=5432 \
    PGDATA=/var/lib/postgresql/demo-data \
    JWT_SECRET=offline-demo-only-not-for-production

EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --start-period=30s --retries=5 \
    CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["mobile-doctors-entrypoint"]
