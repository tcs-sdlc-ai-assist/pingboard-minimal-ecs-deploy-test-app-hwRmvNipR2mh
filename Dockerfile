FROM node:20-alpine
WORKDIR /app

# Copy source
COPY backend/ backend/
COPY frontend/ frontend/

# Install backend dependencies (production only)
RUN cd backend && npm install --production

# Install frontend dependencies and build
RUN cd frontend && npm install && npm run build

# Copy Vite build output to backend/public (dist is generated inside container)
RUN mkdir -p backend/public && cp -r frontend/dist/. backend/public/

# Cleanup frontend to reduce image size
RUN rm -rf frontend/node_modules frontend/dist frontend/src

EXPOSE 80

CMD ["node", "backend/server.js"]
