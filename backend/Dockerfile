FROM node:trixie-slim

WORKDIR /app

COPY package*.json . 

RUN npm ci 

COPY . . 

ENV PORT=port_placeholder
ENV MONGODB_URI=mongo_placeholder
ENV JWT_SECRET=secret_key_placeholder

EXPOSE 3000

CMD ["node","server.js"]