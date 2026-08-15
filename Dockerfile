FROM node:20-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./
COPY ubuntu-Frontend/package.json ./ubuntu-Frontend/package.json

RUN npm ci


FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/package-lock.json ./package-lock.json
COPY --from=deps /app/ubuntu-Frontend/package.json ./ubuntu-Frontend/package.json

COPY ubuntu-Frontend ./ubuntu-Frontend

WORKDIR /app/ubuntu-Frontend

ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build


FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app/ubuntu-Frontend/public ./public
COPY --from=builder /app/ubuntu-Frontend/.next ./.next
COPY --from=builder /app/ubuntu-Frontend/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
