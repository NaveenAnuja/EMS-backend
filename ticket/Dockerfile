FROM node:22.13.1

WORKDIR /app

# Copy the package.json and install dependencies
COPY package.json ./
RUN npm install

# Copy the rest of your application files
COPY . .

# Expose port 5000
EXPOSE 5001

# Environment Variables
ENV PORT=5001
ENV SMTP_HOST=smtp.gmail.com
ENV SMTP_PORT=587
ENV SMTP_USER=tumiraduli@gmail.com
ENV SMTP_PASS=ffltmejgmsfhumgf 
ENV DB_USERNAME=root
ENV DB_PASSWORD="fS;E_KZ5{[l6D::(tcLz,OT>Bv(?)s0~"
ENV DB_NAME=eventmanagement
ENV DB_DIALECT=mysql
ENV DB_HOST=ls-7698545c4bd8121e206e6f02e85245a2e29a62e6.cxoqamu2wl53.ap-south-1.rds.amazonaws.com

ENV JWT_SECRET=8eaf4be3a3fc7425fb7ff6bfc7d3f00f5fcfc8d9f1ac36298bb0a0f07cbec30b1a165f08c62c825ca4f9b5e66b7036fd215b998ec1cf8d4410de3d51cf6a0d387

# Command to start the application
CMD ["node", "server.js"]
