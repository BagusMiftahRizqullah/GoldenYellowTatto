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
    for i in 1 2 3; do npm install --ignore-scripts && break || sleep 10; done

RUN npx --no-install prisma generate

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

RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# Instead of running npm ci in production which can fail without full source,
# we copy node_modules directly from the deps phase. The deps phase already
# contains all dependencies needed.
COPY --from=deps /app/node_modules ./node_modules
# Also copy package.json so Next.js and npm can read versions/metadata
COPY package.json ./

# Next.js standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Copy Prisma schema
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

# Ensure the .next directory has correct permissions
RUN mkdir -p .next && chown nextjs:nodejs .next

USER nextjs

EXPOSE 3005

ENV PORT=3005
ENV HOSTNAME="0.0.0.0"

# Running npx prisma from the fully intact node_modules copied from deps
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
