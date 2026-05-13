FROM node:22-slim AS build

WORKDIR /app

COPY ./package.json /app/package.json
COPY ./yarn.lock /app/yarn.lock
COPY ./.npmrc /app/.npmrc

RUN yarn install

COPY ./angular.json /app/angular.json
COPY ./tsconfig.json /app/tsconfig.json
COPY ./tsconfig.app.json /app/tsconfig.app.json
COPY ./translate /app/translate
COPY ./types /app/types
COPY ./public /app/public
COPY ./src /app/src

RUN yarn build

FROM nginx:alpine
COPY --from=build /app/dist/ob-merchant-portal/browser /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
