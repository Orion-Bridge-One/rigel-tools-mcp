FROM node:22-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY src ./src
# tools/list works without a token; tool calls need APIFY_TOKEN
CMD ["node", "src/index.js"]
