FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm

FROM base AS builder
WORKDIR /app

# Copy root workspace files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy api package.json
COPY apps/api/package.json ./apps/api/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy api source
COPY apps/api ./apps/api

# Build api
WORKDIR /app/apps/api
RUN pnpm build

# Production image
FROM base AS runner
WORKDIR /app

# Copy built artifacts and dependencies
# Note: In a real monorepo optimization, we'd prune devDependencies, 
# but for simplicity we'll copy node_modules from builder or reinstall prod deps.
# Since we're using pnpm, copying node_modules might be tricky with symlinks if not careful.
# A safer approach for simple deployment is to bundle everything or just run from the built source with dependencies.

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/apps/api/package.json ./apps/api/package.json
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules

WORKDIR /app/apps/api

EXPOSE 3001

CMD ["node", "dist/src/index.js"]
