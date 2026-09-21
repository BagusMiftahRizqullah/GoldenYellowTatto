# Base image
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat openssl

# ============================
# Install dependencies
# ============================
FROM base AS deps
WORKDIR /app

COPY package.json package-lock.json* ./
COPY prisma ./prisma/

RUN --mount=type=cache,target=/root/.npm \
    npm config set fetch-retries 5 --global && \
    npm config set fetch-retry-maxtimeout 120000 --global && \
    npm config set fetch-retry-mintimeout 10000 --global && \
    for i in 1 2 3; do npm install && break || sleep 10; done

# ============================
# Build application
# ============================
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ARG DATABASE_URL
ENV DATABASE_URL=${DATABASE_URL}
ARG JWT_SECRET
ENV JWT_SECRET=${JWT_SECRET}
ARG GOOGLE_CLIENT_EMAIL
ENV GOOGLE_CLIENT_EMAIL=${GOOGLE_CLIENT_EMAIL}
ARG GOOGLE_PRIVATE_KEY
ENV GOOGLE_PRIVATE_KEY=${GOOGLE_PRIVATE_KEY}
ARG GOOGLE_CALENDAR_ID
ENV GOOGLE_CALENDAR_ID=${GOOGLE_CALENDAR_ID}
ARG MINIO_ENDPOINT
ENV MINIO_ENDPOINT=${MINIO_ENDPOINT}
ARG MINIO_PORT
ENV MINIO_PORT=${MINIO_PORT}
ARG MINIO_USE_SSL
ENV MINIO_USE_SSL=${MINIO_USE_SSL}
ARG MINIO_ACCESS_KEY
ENV MINIO_ACCESS_KEY=${MINIO_ACCESS_KEY}
ARG MINIO_SECRET_KEY
ENV MINIO_SECRET_KEY=${MINIO_SECRET_KEY}
ARG MINIO_BUCKET
ENV MINIO_BUCKET=${MINIO_BUCKET}
ARG NEXT_PUBLIC_BASE_URL
ENV NEXT_PUBLIC_BASE_URL=${NEXT_PUBLIC_BASE_URL}
ARG SITE_URL
ENV SITE_URL=${SITE_URL}

RUN --mount=type=cache,target=/root/.npm \
    npm config set fetch-retries 5 --global && \
    npm run build

# ============================
# Production image
# ============================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_BASE_URL=${NEXT_PUBLIC_BASE_URL}
ENV SITE_URL=${SITE_URL}

RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# Instead of running npm ci in production which can fail without full source,
# we copy node_modules directly from the deps phase. The deps phase already
# contains all dependencies needed (including devDependencies for Prisma).
COPY --from=deps /app/node_modules ./node_modules
# Also copy package.json so Next.js and npm can read versions/metadata
COPY package.json ./

# Next.js standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Copy Prisma schema
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

# Script pemeliharaan (mis. npm run media:normalize-urls). Tidak ikut ke dalam
# output standalone Next.js, jadi harus disalin sendiri agar bisa dijalankan
# dari dalam container.
COPY --from=builder --chown=nextjs:nodejs /app/scripts ./scripts

# Ensure the .next directory has correct permissions
RUN mkdir -p .next && chown nextjs:nodejs .next

USER nextjs

EXPOSE 3005

ENV PORT=3005
ENV HOSTNAME="0.0.0.0"

# Prisma client sudah digenerate di postinstall, jadi langsung migrate & start
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
