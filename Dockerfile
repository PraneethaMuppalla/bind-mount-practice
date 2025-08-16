FROM node

WORKDIR /app

COPY . .

RUN npm ci

ENV port=3000

CMD [ "npm", "start" ]