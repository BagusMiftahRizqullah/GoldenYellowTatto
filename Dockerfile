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
    npm ci

# Generate Prisma Client di deps stage, hasilnya ikut tercopy ke builder
RUN npx prisma generate

# ============================
# Build application
# ============================
FROM base AS builder
WORKDIR /app

# Copy dependency node_modules
COPY --from=deps /app/node_modules ./node_modules
# Copy all source files
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# ARG for build phase if Prisma requires DB connection
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN --mount=type=cache,target=/root/.npm \
    npm run build

# ============================
# Production image
# ============================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# Install prisma globally for migration in runtime
RUN npm install -g prisma

# Prisma schema and generated client engine
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma

# Next standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE 3005

ENV PORT=3005
ENV HOSTNAME="0.0.0.0"

# CMD to deploy migrations and start server
CMD ["sh", "-c", "prisma migrate deploy && node server.js"]
