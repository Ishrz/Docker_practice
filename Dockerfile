FROM node:alpine-20

COPY package.json .
COPY package-lock.json .

RUN npm install

COPY ./server.js .

CMD ["node" , "server.js"]

