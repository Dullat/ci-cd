FROM node:24-alpine

ARG APP_VERSION=dev
ENV NODE_ENV=production
ENV APP_VERSION=$APP_VERSION

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

# Run as non-root user for container security
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
