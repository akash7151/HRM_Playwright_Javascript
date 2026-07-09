FROM mcr.microsoft.com/playwright:v1.61.1-jammy

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ENV ENV=qa
ENV HEADLESS=true
ENV CI=true

CMD ["npx", "playwright", "test", "--project=chromium"]
