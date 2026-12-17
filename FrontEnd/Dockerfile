
FROM node

WORKDIR /todoappfrontend

COPY . /todoappfrontend

RUN npm install

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]