FROM node:22.13.1

WORKDIR /app


COPY package.json ./
RUN npm install


COPY . .


EXPOSE 4000


ENV PORT=4000
ENV SMTP_HOST=smtp.gmail.com
ENV SMTP_PORT=587
ENV SMTP_USER=tumiraduli@gmail.com
ENV SMTP_PASS=ffltmejgmsfhumgf 
ENV JWT_SECRET=8eaf4be3a3fc7425fb7ff6bfc7d3f00f5fcfc8d9f1ac36298bb0a0f07cbec30b1a165f08c62c825ca4f9b5e66b7036fd215b998ec1cf8d4410de3d51cf6a0d387
ENV USER_SERVICE_URL="http://tacniz-0-2-tz-081-user-service"
ENV SYSTEM_SERVICE_URL="http://tacniz-0-2-tz-081-system-service"
ENV TICKET_SERVICE_URL="http://tacniz-0-2-tz-081-ticketing-service"
ENV FEEDBACK_SERVICE_URL="http://tacniz-0-2-tz-081-feedback-service"
ENV REVENUE_SERVICE_URL="http://tacniz-0-2-tz-081-revenue-service"




# Command to start the application
CMD ["node", "gateway.js"]
