FROM node

WORKDIR /app

COPY ./apps/frontend/package.json .

RUN npm i

RUN npm i -g serve

COPY ./apps/frontend/ .

RUN npm run build

EXPOSE 8082

CMD ["serve", "-s", "dist"]