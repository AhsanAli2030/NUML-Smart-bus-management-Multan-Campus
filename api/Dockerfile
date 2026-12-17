FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/* && npm install -g bun@1
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN DATABASE_URL="mysql://build:build@localhost:3306/build" bunx prisma generate && node_modules/.bin/nest build
ENV NODE_ENV=production
CMD ["sh", "-c", "node scripts/load-seed.mjs && node_modules/.bin/prisma migrate deploy && node dist/main"]
