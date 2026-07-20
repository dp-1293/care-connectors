# Multi-stage Dockerfile for single-service Render deployment

# 1. Build Client React SPA
FROM node:22-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# 2. Build Server Express API
FROM node:22-alpine AS server-build
WORKDIR /app/server
COPY server/package*.json ./
COPY server/prisma ./prisma
RUN npm install
COPY server/ ./
RUN npm run build

# 3. Production Runtime Container
FROM node:22-alpine
WORKDIR /app
COPY --from=client-build /app/client/dist ./client/dist
COPY --from=server-build /app/server ./server

WORKDIR /app/server
EXPOSE 4000
CMD ["sh", "-c", "(npx prisma db push && node prisma/seed.js || echo 'Database migration pending valid DATABASE_URL') & node dist/index.js"]
