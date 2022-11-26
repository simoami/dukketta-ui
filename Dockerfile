### STAGE 1: Build ###
FROM node:16-slim as build-stage

# uncomment next line if picking a slim image
RUN apt-get update || : && apt-get install python -y

WORKDIR /app

COPY package*.json yarn.lock /app/

RUN yarn install --immutable

COPY ./ /app/

ARG DEPLOY_ENV
RUN yarn build:$DEPLOY_ENV


### STAGE 2: Production Environment ###
FROM nginx:1.15-alpine

COPY --from=build-stage /app/build/ /usr/share/nginx/html

# Copy the custom nginx.conf to enable additional features
COPY --from=build-stage /app/nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

