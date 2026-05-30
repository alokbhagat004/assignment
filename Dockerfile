FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

# Install dependencies, bypassing the post-install scripts or audit warnings for production
RUN npm ci --only=production

# Copy source files
COPY . .

# Expose API port
EXPOSE 3000

# Start node application
CMD [ "npm", "start" ]
