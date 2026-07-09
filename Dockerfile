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
    npm ci --omit=dev

# ============================
# Build application
# ============================
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./
COPY components ./components
COPY app ./app
COPY lib ./lib
COPY hooks ./hooks
COPY stores ./stores
COPY actions ./actions
COPY public ./public
COPY next.config.js tsconfig.json postcss.config.js tailwind.config.js ./

# Generate Prisma Client (prisma CLI is devDependency, use npx to auto-fetch)
RUN npx --yes prisma generate

ENV NEXT_TELEMETRY_DISABLED=1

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

COPY --from=builder /app/public ./public

RUN mkdir .next
RUN chown -R nextjs:nodejs .next

# Next standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Prisma
COPY --from=builder /app/prisma ./prisma

USER nextjs

EXPOSE 3005

ENV PORT=3005
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]