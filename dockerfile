# ---------- Build Stage ----------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# ---------- Production Stage ----------
FROM nginx:stable-alpine

# Remove nginx default page
RUN rm -rf /usr/share/nginx/html/*

# Copy correct Vite build output folder
COPY --from=builder /app/dist/public /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
