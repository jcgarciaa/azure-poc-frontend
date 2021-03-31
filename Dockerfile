#---------------------------------------------------------------
# Stage 0, based on Node.js, to build and compile the frontend
#---------------------------------------------------------------

FROM node:12.18.3-alpine as build-stage

WORKDIR /app

COPY package*.json /app/
RUN if [ "$HTTP_PROXY" != "" ]; then npm config set proxy $HTTP_PROXY && npm install; else npm install; fi

COPY ./ /app/
RUN npm run build

#---------------------------------------------------------------
# Stage 1, based on Nginx, to serve the compiled app
#---------------------------------------------------------------

FROM nginx:1.19.2-alpine

COPY --from=build-stage /app/build/ /usr/share/nginx/html
COPY --from=build-stage /app/config/nginx.conf /etc/nginx/conf.d/default.conf
