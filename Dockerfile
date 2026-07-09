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

RUN npx prisma generate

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
    npm run build

# ============================
# Production image
# ============================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# Create empty package.json for npx to work without warning in production, if needed
COPY package.json ./

# Copy prisma schema and engine
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma

# Copy prisma CLI and its executables correctly
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/prisma ./node_modules/prisma
# Important: ensure bin executable is copied
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.bin/prisma ./node_modules/.bin/prisma

# Next.js standalone output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Ensure the .next directory has correct permissions
RUN mkdir -p .next && chown nextjs:nodejs .next

USER nextjs

EXPOSE 3005

ENV PORT=3005
ENV HOSTNAME="0.0.0.0"

# Run Prisma migrate deploy using the local prisma cli version before starting the Node server
# Using direct path to executable because npx sometimes fails to find local binaries if setup isn't perfect
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && node server.js"]
