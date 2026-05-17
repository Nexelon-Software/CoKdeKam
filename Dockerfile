# Build example (pass secrets via --build-arg, never commit real keys):
#   docker build --build-arg _POSTGRES_URL=... --build-arg _NEXT_PUBLIC_SERVER_URL=...

# Use a specific version of Node.js with Alpine Linux that includes musl libc
FROM node:20-alpine AS base

# Install required system libraries
RUN apk update && apk add --no-cache \
    openssl \
    libc6-compat \
    zlib \
    libgcc \
    ffmpeg

WORKDIR /app

FROM base AS builder
RUN npm install -g turbo@^2.0.3
COPY . .

#RUN turbo prune @cokdekam/nextjs --docker
RUN turbo prune --scope=@cokdekam/nextjs --docker

# Add lockfile and package.json's of isolated subworkspace
FROM base AS installer
WORKDIR /app

# First install the dependencies (as they change less often)
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN npm install -g corepack@0.20
RUN corepack enable
#RUN pnpm install --frozen-lockfile
RUN pnpm install --no-frozen-lockfile

# Build the project
COPY --from=builder /app/out/full/ .
#COPY .env.production ./apps/nextjs/.env.production
COPY turbo.json turbo.json

# Define env arguments from yaml file on GCP
ARG _POSTGRES_URL
ARG _NEXT_PUBLIC_POSTHOG_KEY
ARG _OPENAI_API_KEY
ARG _GEMINI_API_KEY
ARG COMMIT_SHA
ARG _BUILD_TIME
ARG _NEXT_PUBLIC_CURRENT_ENV
ARG _NEXT_PUBLIC_SERVER_URL
ARG _RESEND_API_KEY

# Display environment variables
RUN echo '_POSTGRES_URL :' $_POSTGRES_URL
RUN echo '_NEXT_PUBLIC_POSTHOG_KEY :' $_NEXT_PUBLIC_POSTHOG_KEY
RUN echo 'COMMIT_SHA :' $COMMIT_SHA
RUN echo '_BUILD_TIME :' $_BUILD_TIME
RUN echo '_NEXT_PUBLIC_CURRENT_ENV :' $_NEXT_PUBLIC_CURRENT_ENV
RUN echo '_NEXT_PUBLIC_SERVER_URL :' $_NEXT_PUBLIC_SERVER_URL

# Set environment variables
ENV POSTGRES_URL=${_POSTGRES_URL}
ENV NEXT_PUBLIC_POSTHOG_KEY=${_NEXT_PUBLIC_POSTHOG_KEY}
ENV OPENAI_API_KEY=${_OPENAI_API_KEY}
ENV GEMINI_API_KEY=${_GEMINI_API_KEY}
ENV NEXT_PUBLIC_COMMIT_SHA=${COMMIT_SHA}
ENV AUTH_URL=${_NEXT_PUBLIC_SERVER_URL}
ENV NEXT_PUBLIC_SERVER_URL=${_NEXT_PUBLIC_SERVER_URL}
ENV NODE_ENV="production"
ENV NEXT_PUBLIC_CURRENT_ENV=${_NEXT_PUBLIC_CURRENT_ENV}
ENV RESEND_API_KEY=${_RESEND_API_KEY}
ENV CI=true

# Change to the packages/db/ directory
WORKDIR /app/packages/db

# Generate drizzle-kit migrations (migration will be handled at runtime)
RUN pnpm drizzle-kit generate --config=drizzle.config.ts

# Change back to the original directory
WORKDIR /app

#RUN export BUILD_TIME=$(date -u +"%Y-%m-%dT%H:%M:%SZ") && \
#    echo "BUILD_TIME=${BUILD_TIME}" >> /etc/environment

# Alternatively, you can set it directly in the Dockerfile
ENV NEXT_PUBLIC_BUILD_TIME=${_BUILD_TIME}

RUN pnpm dlx turbo run build --filter=@cokdekam/nextjs...

FROM base AS runner
WORKDIR /app

# Don't run production as root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs

COPY --from=installer /app/apps/nextjs/next.config.js .
COPY --from=installer /app/apps/nextjs/package.json .

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=installer --chown=nextjs:nodejs /app/apps/nextjs/.next/standalone ./
COPY --from=installer --chown=nextjs:nodejs /app/apps/nextjs/.next/static ./apps/nextjs/.next/static
COPY --from=installer --chown=nextjs:nodejs /app/apps/nextjs/public ./apps/nextjs/public

CMD node apps/nextjs/server.js