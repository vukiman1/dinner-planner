FROM node:26-slim AS manifests
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/

FROM manifests AS web-build
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM manifests AS api-dependencies
RUN npm ci --ignore-scripts --omit=dev --workspace @dinner-planner/api --workspace @dinner-planner/shared

FROM node:26-slim
ENV NODE_ENV=production API_PORT=3001 DATA_DIR=/data WEB_DIR=/app/apps/web/dist
WORKDIR /app
RUN install -d -o node -g node "$DATA_DIR"
COPY --chown=node:node --from=api-dependencies /app ./
COPY --chown=node:node packages/shared/src packages/shared/src
COPY --chown=node:node apps/api/src apps/api/src
COPY --chown=node:node apps/api/drizzle apps/api/drizzle
COPY --chown=node:node --from=web-build /app/apps/web/dist apps/web/dist
USER node
WORKDIR /app/apps/api
VOLUME /data
EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --start-interval=1s \
  CMD ["node", "-e", "fetch(`http://localhost:${process.env.API_PORT}/api/health`).then(({ ok }) => process.exit(ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "--import", "tsx", "src/server.ts"]
