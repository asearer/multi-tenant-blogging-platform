FROM node:18-alpine

WORKDIR /app

# Install dependencies first to leverage cache
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port
EXPOSE 4001

# Start the application
CMD ["npm", "start"]
