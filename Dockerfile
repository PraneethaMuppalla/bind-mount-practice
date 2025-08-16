FROM node

WORKDIR /developer/nodejs/bind-mount-practice

COPY . .

RUN npm ci

ENV port=3000

CMD [ "node", "index.js" ]