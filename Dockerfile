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

# Instead of copying individual node_modules directories which causes missing dependency files like .wasm,
# we need to install ONLY production dependencies using npm.
COPY package.json package-lock.json* ./
# We use npm ci --omit=dev to install production dependencies (this includes @prisma/client)
RUN npm ci --omit=dev

# We also need the prisma CLI itself in production for the migration step.
# Installing the EXACT version matching the package.json dependency.
RUN npm install prisma@6.19.3

# Copy the generated prisma client from builder
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma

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

# Using npx since we have installed prisma locally in this runner stage
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
