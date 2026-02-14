# E-Commerce Website Dockerfile

# Use node:18 as base image for building
FROM node:18-alpine as builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source files
COPY . .

# Build the application (if needed for production)
RUN npm run build || echo "No build script, using static files"

# Final stage - use nginx to serve the website
FROM nginx:alpine

# Remove default nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/

# Copy website files from builder stage
COPY --from=builder /app/works /usr/share/nginx/html

# Create directory for assets if needed
RUN mkdir -p /usr/share/nginx/html/assets

# Expose port 80
EXPOSE 80

# Start nginx server
CMD ["nginx", "-g", "daemon off;"]
