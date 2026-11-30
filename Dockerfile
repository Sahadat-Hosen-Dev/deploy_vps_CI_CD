FROM node:20-alpine
WORKDIR /deploy_vps_CI_CD
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 4000
USER node
CMD ["node", "src/index.js"]