# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies (utilizando cache de camadas do Docker)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code and build
COPY . .
RUN npm run build

# Production Stage
FROM nginx:alpine

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Home status check, started by the nginx entrypoint
COPY --chmod=755 docker/40-ping-home.sh /docker-entrypoint.d/

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
