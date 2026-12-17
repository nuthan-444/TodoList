FROM node

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PWD=qwerty

RUN mkdir -p todoappbackend

COPY . /todoappbackend

RUN cd /todoappbackend && npm install

CMD ["node", "/todoappbackend/server.js"]