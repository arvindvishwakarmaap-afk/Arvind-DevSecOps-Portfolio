
FROM nginx:alpine

# Upgrade installed OS packages to patched versions
RUN apk upgrade --no-cache

WORKDIR /usr/share/nginx/html

COPY . .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
