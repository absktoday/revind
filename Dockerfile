FROM node:20-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy dependency files
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

# Copy source code and build
COPY . .
RUN pnpm run build

# Prune dev dependencies footprint
RUN pnpm prune --prod

FROM node:20-alpine

WORKDIR /app

# Copy built app and node_modules
COPY --from=builder /app/build build/
COPY --from=builder /app/node_modules node_modules/
COPY package.json ./

# SvelteKit adapter-node listens on 3000 by default
EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000

CMD [ "node", "build" ]
