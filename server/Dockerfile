FROM node:20

#CA CERTS REQUIRED FOR MONGO ATLAS TLS
RUN apt-get update && apt-get install -y ca-certificates && update-ca-certificates

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "start"]
