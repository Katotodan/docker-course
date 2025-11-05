FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
COPY . .

ENV PORT=8080
ENV HOST=http://localhost

RUN npm install

EXPOSE 8080
CMD ["npm", "start"]