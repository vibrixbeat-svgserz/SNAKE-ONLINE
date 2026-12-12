FROM node:22-alpine
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install --omit=dev
COPY server ./server
COPY client ./client
RUN cd client && npm install && npm run build
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "--prefix", "server", "start"]
