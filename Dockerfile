# --- deps ---
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock .yarnrc.yml ./
RUN corepack enable && yarn install --immutable

# --- builder ---
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
# yarn build runs scripts/cms-pull.mjs first. Without these it quietly keeps
# the lib/cms-data.json committed in the image; pass --strict in CI to fail
# the build instead when the CMS is unreachable.
ARG CMS_API_URL
ARG CMS_SITE=rava
ARG CMS_API_TOKEN
ENV CMS_API_URL=$CMS_API_URL
ENV CMS_SITE=$CMS_SITE
ENV CMS_API_TOKEN=$CMS_API_TOKEN
RUN corepack enable && yarn build

# --- runner ---
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3100
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3100

CMD ["node", "server.js"]
